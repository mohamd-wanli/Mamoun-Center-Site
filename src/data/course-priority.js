const prioritySlugs = [
  "advanced-phone-repair",
  "mens-barbering",
  "womens-hair-styling",
  "womens-tailoring",
  "administrative-leadership",
  "skin-care",
  "hair-color-techniques",
  "evening-bridal-tailoring",
  "advanced-auto-mechanics",
  "practical-accounting",
  "graphic-design",
  "icdl",
];

export function prioritizeCourses(courses) {
  const priorityBySlug = new Map(prioritySlugs.map((slug, index) => [slug, index]));

  return [...courses].sort((first, second) => {
    const firstPriority = priorityBySlug.get(first.slug);
    const secondPriority = priorityBySlug.get(second.slug);

    if (firstPriority === undefined) return secondPriority === undefined ? 0 : 1;
    if (secondPriority === undefined) return -1;
    return firstPriority - secondPriority;
  });
}
