import { useState } from "react";
import {
  Images,
  MessageSquareQuote,
  CircleHelp,
  BookOpen,
  Play,
} from "lucide-react";

import { t, language } from "../../i18n/index.js";
import { getCourseContent } from "../../data/course-content.js";

// import "./CourseContent.css";

const isVideoItem = (item) =>
  item?.type === "video" || /\.(mp4|webm|ogg)$/i.test(item?.src || "");

function GalleryVideo({ item, title, index }) {
  const [playing, setPlaying] = useState(false);

  if (playing) {
    return (
      <div className="course-gallery-item">
        <video
          src={item.src}
          poster={item.poster}
          controls
          autoPlay
          playsInline
          preload="metadata"
          width="600"
          height="450"
        />
      </div>
    );
  }

  return (
    <button
      type="button"
      className="course-gallery-video-trigger"
      onClick={() => setPlaying(true)}
      aria-label={`${title} — ${index + 1}`}
    >
      {item.poster ? (
        <img
          src={item.poster}
          alt={`${title} — ${index + 1}`}
          loading="lazy"
          width="600"
          height="450"
        />
      ) : (
        <span className="course-gallery-video-placeholder" aria-hidden="true" />
      )}

      <span className="course-gallery-play" aria-hidden="true">
        <Play size={26} fill="currentColor" />
      </span>
    </button>
  );
}

export default function CourseContent({ program }) {
  // Existing locally managed course content
  const localContent = getCourseContent(program.slug);

  // WordPress full description
  const fullContent = program.fullContent?.trim() || "";

  // WordPress gallery takes priority over local gallery
  const gallery = program.wpGallery?.length
    ? program.wpGallery
    : localContent?.images?.length
      ? localContent.images
      : program.gallery || [];

  const galleryTitle = localContent?.title || program.title;

  // WordPress FAQs take priority when available
  const faq =
    program.faq?.length > 0
      ? program.faq
      : localContent?.faq?.length > 0
        ? localContent.faq
        : [
            {
              question: t("ما الذي سأتعلمه في هذه الدورة؟"),
              answer: program.description || t("تفاصيل الدورة قريباً."),
            },
            {
              question: t("كم عدد ساعات التدريب؟"),
              answer: program.hours || t("سيتم تحديد الساعات لاحقاً."),
            },
          ];

  // WordPress testimonials take priority when available
  const testimonials =
    program.testimonials?.length > 0
      ? program.testimonials
      : localContent?.testimonials || [];

  const hasLocalSections = localContent?.sections?.length > 0;

  return (
    <div className="course-enrichment">
      {/* FULL DESCRIPTION */}

      {program.fromWordPress && fullContent && (
        <section className="details-card">
          <h2 className="details-section-title">
            <BookOpen size={20} className="title-icon" />
            {t("تفاصيل التدريب ومخرجاته")}
          </h2>

          <div className="course-content-section" dir="auto">
            <p>{fullContent}</p>
          </div>
        </section>
      )}

      {/* EXISTING LOCAL COURSE CONTENT */}

      {hasLocalSections && !fullContent && (
        <section className="details-card">
          <h2 className="details-section-title">
            <BookOpen size={20} className="title-icon" />
            {t("تفاصيل التدريب ومخرجاته")}
          </h2>

          {localContent.parentProgram && (
            <p className="course-source-note">
              {t("هذه المعلومات والصور والانطباعات تخص البرنامج الأشمل:")}{" "}
              <span lang="ar" dir="rtl">
                {localContent.title}
              </span>
            </p>
          )}

          {language === "en" && (
            <p className="course-source-note">
              Original course information is provided in Arabic.
            </p>
          )}

          <div lang="ar" dir="rtl">
            {localContent.sections.map((section, i) => (
              <section className="course-content-section" key={i}>
                <h3>{section.title}</h3>

                {section.paragraphs.map((paragraph, j) => (
                  <p key={j}>{paragraph}</p>
                ))}
              </section>
            ))}
          </div>
        </section>
      )}

      {/* GALLERY */}

      <section className="details-card">
        <h2 className="details-section-title">
          <Images size={20} className="title-icon" />
          {t("معرض الدورات السابقة")}
        </h2>

        {gallery.length > 0 ? (
          <div className="course-gallery">
            {gallery.map((image, i) =>
              isVideoItem(image) ? (
                <GalleryVideo
                  key={image.src}
                  item={image}
                  title={galleryTitle}
                  index={i}
                />
              ) : (
                <a
                  key={image.src}
                  href={image.src}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${t("عرض الصورة")} ${i + 1}`}
                >
                  <img
                    src={image.src}
                    alt={`${galleryTitle} — ${i + 1}`}
                    loading="lazy"
                    width="600"
                    height="450"
                  />
                </a>
              ),
            )}
          </div>
        ) : (
          <p className="course-empty">{t("لم تُنشر صور لهذه الدورة بعد.")}</p>
        )}
      </section>

      {/* TESTIMONIALS */}

      <section className="details-card">
        <h2 className="details-section-title">
          <MessageSquareQuote size={20} className="title-icon" />
          {t("انطباعات المشاركين بعد إنهاء الدورة")}
        </h2>

        {testimonials.length > 0 ? (
          <div className="course-testimonials" lang="ar" dir="rtl">
            {testimonials.map((review, i) => (
              <figure className="course-testimonial" key={i}>
                <blockquote>{review.quote}</blockquote>

                <figcaption>
                  <span className="course-review-avatar" aria-hidden="true">
                    {review.name?.charAt(0) || "؟"}
                  </span>

                  <cite>{review.name}</cite>
                </figcaption>
              </figure>
            ))}
          </div>
        ) : (
          <p className="course-empty">
            {t("لم تُنشر انطباعات طلاب لهذه الدورة بعد.")}
          </p>
        )}
      </section>

      {/* FAQ */}

      <section className="details-card">
        <h2 className="details-section-title">
          <CircleHelp size={20} className="title-icon" />
          {t("الأسئلة الشائعة")}
        </h2>

        <div
          className="course-faq"
          lang={language}
          dir="auto"
          key={program.slug}
        >
          {faq.map((item, i) => (
            <details key={i}>
              <summary>{item.question}</summary>
              <p>{item.answer}</p>
            </details>
          ))}
        </div>
      </section>
    </div>
  );
}
