import { useEffect, useMemo, useState } from "react";
import { programs as staticPrograms } from "../data/courses.js";
import { fetchWordPressCourses } from "../services/wordpressCourses.js";

const siteUrl = (import.meta.env.VITE_WORDPRESS_SITE_URL || "").trim();
const categorySlug = (
  import.meta.env.VITE_WORDPRESS_COURSES_CATEGORY || "courses"
).trim();

let cachedWpCourses = null;

function mergeCourses(localPrograms, wpCourses) {
  if (!wpCourses || !wpCourses.length) return localPrograms;

  const wpBySlug = new Map(wpCourses.map((course) => [course.slug, course]));
  const merged = localPrograms.map((local) => {
    const wp = wpBySlug.get(local.slug);
    if (!wp) return local;
    wpBySlug.delete(local.slug);
    return {
      ...local,
      title: wp.title || local.title,
      description: wp.description || local.description,
      image: wp.image || local.image,
      ...(wp.wpGallery?.length ? { wpGallery: wp.wpGallery } : {}),
    };
  });

  // Any remaining WordPress courses with new slugs are added at the top
  const fallbackImg = localPrograms[0]?.image;
  const newCourses = [...wpBySlug.values()].map((c) => ({
    ...c,
    image: c.image || fallbackImg,
  }));
  return [...newCourses, ...merged];
}

export default function useWordPressCourses() {
  const [wpCourses, setWpCourses] = useState(cachedWpCourses);

  useEffect(() => {
    if (!siteUrl || cachedWpCourses !== null) return;
    const controller = new AbortController();
    let active = true;
    const timeout = setTimeout(() => controller.abort(), 12000);

    fetchWordPressCourses({ siteUrl, categorySlug, signal: controller.signal })
      .then((courses) => {
        cachedWpCourses = courses;
        if (active) setWpCourses(courses);
      })
      .catch(() => {
        // Silently fall back to static courses if WordPress is unreachable
      })
      .finally(() => clearTimeout(timeout));

    return () => {
      active = false;
      clearTimeout(timeout);
      controller.abort();
    };
  }, []);

  return useMemo(
    () => mergeCourses(staticPrograms, wpCourses),
    [wpCourses],
  );
}
