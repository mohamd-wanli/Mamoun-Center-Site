import { t } from "../i18n/index.js";

function plainText(html = "") {
  if (!html) return "";
  const doc = new DOMParser().parseFromString(html, "text/html");
  doc.querySelectorAll("script, style").forEach((node) => node.remove());
  doc.querySelectorAll("p, br, div, li").forEach((node) => node.append(" "));
  return (doc.body.textContent || "").replace(/\s+/g, " ").trim();
}

function cleanExcerpt(text = "") {
  return text
    .replace(
      /(?:\s*(?:…|\.{2,}|\[\s*(?:…|\.{2,})\s*\]))?\s*(?:اقرأ أكثر|إقرأ أكثر|اقرأ المزيد|قراءة المزيد|Read more|Continue reading)\s*[»←→]*\s*$/i,
      "",
    )
    .replace(/\s*\[\s*(?:…|\.{2,})\s*\]\s*$/, "")
    .trim();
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
// Convert textarea lines into clean arrays
function parseLines(value) {
  if (Array.isArray(value)) return value;

  if (typeof value !== "string" || !value.trim()) {
    return [];
  }

  return value
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean);
}

// Convert syllabus textarea into React syllabus objects
function parseSyllabus(value) {
  return parseLines(value)
    .map((line) => {
      const parts = line.split("|").map((part) => part.trim());

      if (parts.length < 2) return null;

      const [unit, title, topicsText = ""] = parts;

      const topics = topicsText
        .split(";")
        .map((topic) => topic.trim())
        .filter(Boolean);

      return {
        unit,
        title,
        topics,
      };
    })
    .filter(Boolean);
}

// Parse FAQ: Question || Answer
function parseFaq(value) {
  return parseLines(value)
    .map((line) => {
      const separator = line.indexOf("||");

      if (separator === -1) {
        return {
          question: t("سؤال شائع"),
          answer: line.trim(),
        };
      }

      return {
        question: line.slice(0, separator).trim(),
        answer: line.slice(separator + 2).trim(),
      };
    })
    .filter((item) => item.question && item.answer);
}

// Parse testimonials: Name || Review
function parseTestimonials(value) {
  return parseLines(value)
    .map((line) => {
      const separator = line.indexOf("||");

      if (separator === -1) return null;

      return {
        name: line.slice(0, separator).trim(),
        quote: line.slice(separator + 2).trim(),
      };
    })
    .filter((item) => item?.name && item?.quote);
}

function mapWordPressCourse(post, index) {
  const media = post._embedded?.["wp:featuredmedia"]?.[0];
  const acf = post.acf || {};

  const slug = post.slug || `wp-course-${post.id}`;

  const categoryId = VALID_CATEGORIES.has(acf.category_id)
    ? acf.category_id
    : "tech";

  const summary = cleanExcerpt(
    plainText(post.excerpt?.rendered) || plainText(post.content?.rendered),
  );

  const fullContent = plainText(post.content?.rendered);

  const hours = acf.hours || t("ساعات مرنة");

  return {
    id: `wp-${post.id}`,
    slug,

    // React details page
    path: `/courses/${slug}`,

    // Category
    categoryId,
    categoryLabel: VALID_CATEGORIES.get(categoryId),
    department: acf.department || VALID_CATEGORIES.get(categoryId),

    // Basic information
    badge: acf.badge || t("دورة تدريبية"),
    title:
      plainText(post.title?.rendered) || `${t("دورة تدريبية")} ${index + 1}`,

    subtitle: acf.subtitle || "",

    description: summary.length > 260 ? `${summary.slice(0, 257)}…` : summary,

    fullContent,

    // Images
    image: publicUrl(media?.source_url),
    wpGallery: extractGalleryMedia(post.content?.rendered),

    // Training information
    duration: acf.duration || hours,
    hours,
    level: acf.level || t("متعدد المستويات"),
    certificate: acf.certificate || t("شهادة معتمدة من المركز"),
    practicalPercentage: acf.practical_percentage || "100%",

    // Ratings
    rating: Number(acf.rating) || 4.8,
    reviewsCount: Number(acf.reviews_count) || 0,

    // Structured course information
    highlights: parseLines(acf.highlights),
    syllabus: parseSyllabus(acf.syllabus),
    careerOpportunities: parseLines(acf.career_opportunities),

    // Additional content
    faq: parseFaq(acf.faq),
    testimonials: parseTestimonials(acf.testimonials),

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
