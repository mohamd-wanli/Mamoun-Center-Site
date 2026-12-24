import { t } from "../i18n/index.js";

function plainText(html = "") {
  if (!html) return "";
  const doc = new DOMParser().parseFromString(html, "text/html");
  doc.querySelectorAll("script, style").forEach((node) => node.remove());
  doc.querySelectorAll("p, br, div, li").forEach((node) => node.append(" "));
  return (doc.body.textContent || "").replace(/\s+/g, " ").trim();
}

function publicUrl(value) {
  try {
    const url = new URL(value);
    return ["https:", "http:"].includes(url.protocol) ? url.href : undefined;
  } catch {
    return undefined;
  }
}

function extractGalleryMedia(html = "") {
  if (!html) return [];
  const doc = new DOMParser().parseFromString(html, "text/html");
  const media = [];
  const seen = new Set();

  doc.querySelectorAll("img").forEach((img) => {
    const src = publicUrl(img.getAttribute("src") || img.dataset?.src || "");
    if (src && !seen.has(src)) {
      seen.add(src);
      media.push({ src });
    }
  });

  doc.querySelectorAll("video").forEach((video) => {
    const rawSrc =
      video.getAttribute("src") ||
      video.querySelector("source")?.getAttribute("src") ||
      "";
    const src = publicUrl(rawSrc);
    const poster = publicUrl(video.getAttribute("poster") || "");
    if (src && !seen.has(src)) {
      seen.add(src);
      media.push({ src, type: "video", ...(poster ? { poster } : {}) });
    }
  });

  return media;
}

const VALID_CATEGORIES = new Map([
  ["tech", t("إلكترونيات وصيانة")],
  ["business", t("محاسبة وإدارة")],
  ["computer", t("برمجة وتصميم وهندسة")],
  ["fashion", t("تصميم وخياطة")],
  ["beauty", t("تجميل وحلاقة")],
  ["media", t("تصوير ومونتاج")],
]);

function mapWordPressCourse(post, index) {
  const media = post._embedded?.["wp:featuredmedia"]?.[0];
  const acf = post.acf || {};
  const fullContent = plainText(post.content?.rendered);
  const slug = post.slug || `wp-course-${post.id}`;

  const categoryId = VALID_CATEGORIES.has(acf.category_id)
    ? acf.category_id
    : "tech";

  const summary =
    plainText(post.excerpt?.rendered) || plainText(post.content?.rendered);

  const hours = acf.hours || t("ساعات مرنة");

  return {
    id: `wp-${post.id}`,
    slug,
    fullContent,

    // React course detail route
    path: `/courses/${slug}`,

    categoryId,
    categoryLabel: VALID_CATEGORIES.get(categoryId),
    department: acf.department || VALID_CATEGORIES.get(categoryId),

    badge: acf.badge || t("دورة تدريبية"),

    title:
      plainText(post.title?.rendered) || `${t("دورة تدريبية")} ${index + 1}`,

    subtitle: acf.subtitle || "",

    description: summary.length > 260 ? `${summary.slice(0, 257)}…` : summary,

    image: publicUrl(media?.source_url),

    duration: acf.duration || hours,
    hours,
    level: acf.level || t("متعدد المستويات"),
    certificate: acf.certificate || t("شهادة معتمدة من المركز"),

    practicalPercentage: acf.practical_percentage || "100%",

    rating: Number(acf.rating) || 4.8,
    reviewsCount: Number(acf.reviews_count) || 0,

    highlights: Array.isArray(acf.highlights) ? acf.highlights : [],

    syllabus: Array.isArray(acf.syllabus) ? acf.syllabus : [],

    careerOpportunities: Array.isArray(acf.career_opportunities)
      ? acf.career_opportunities
      : [],

    wpGallery: extractGalleryMedia(post.content?.rendered),

    fromWordPress: true,
  };
}
export async function fetchWordPressCourses({
  siteUrl,
  categorySlug = "courses",
  signal,
}) {
  const base = publicUrl(siteUrl.trim());
  if (!base) throw new Error("Invalid WordPress site URL");

  const root = new URL(base);
  root.search = "";
  root.hash = "";
  root.pathname = `${root.pathname.replace(/\/$/, "")}/wp-json/wp/v2/`;

  async function request(resource, params = {}) {
    const url = new URL(resource, root);
    url.search = new URLSearchParams(params).toString();
    console.log("[WP Courses] Requesting:", url.href);
    const response = await fetch(url, {
      signal,
      cache: "no-store",
      credentials: "omit",
      headers: { Accept: "application/json" },
    });
    if (!response.ok) {
      throw new Error(`WordPress request failed (${response.status})`);
    }
    const result = await response.json();
    console.log("[WP Courses] Response:", resource, result);
    if (!Array.isArray(result)) {
      throw new Error("Unexpected WordPress response");
    }
    return result;
  }

  // 1. Prefer a dedicated "courses" Custom Post Type if registered in WordPress
  // Courses category ID verified in WordPress
  const categoryId = "116";

  console.log("[WP Courses] Fetching posts from category:", categoryId);

  const posts = await request("posts", {
    categories: categoryId,
    status: "publish",
    per_page: "100",
    orderby: "date",
    order: "desc",
    _embed: "wp:featuredmedia",
  });

  console.log("[WP Courses] Retrieved posts:", posts);

  return posts
    .filter((post) => post.status === "publish")
    .map(mapWordPressCourse);
}
