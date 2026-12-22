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
  const content = getCourseContent(program.slug);
  const gallery = program.wpGallery?.length
    ? program.wpGallery
    : content?.images.length
      ? content.images
      : program.gallery || [];
  const galleryTitle = content?.title || program.title;
  const faq = content?.faq || [
    {
      question: t("ما الذي سأتعلمه في هذه الدورة؟"),
      answer: program.description,
    },
    { question: t("كم عدد ساعات التدريب؟"), answer: program.hours },
  ];
  return (
    <div className="course-enrichment">
      {content && (
        <section className="details-card">
          <h2 className="details-section-title">
            <BookOpen size={20} className="title-icon" />
            {t("تفاصيل التدريب ومخرجاته")}
          </h2>
          {content.parentProgram && (
            <p className="course-source-note">
              {t("هذه المعلومات والصور والانطباعات تخص البرنامج الأشمل:")}{" "}
              <span lang="ar" dir="rtl">
                {content.title}
              </span>
            </p>
          )}
          {language === "en" && (
            <p className="course-source-note">
              Original course information is provided in Arabic.
            </p>
          )}
          <div lang="ar" dir="rtl">
            {content.sections.map((section, i) => (
              <section className="course-content-section" key={i}>
                <h3>{section.title}</h3>
                {section.paragraphs.map((paragraph, j) => (
                  <p key={j}>{paragraph}</p>
                ))}
              </section>
            ))}
          </div>
          {/* <a className="course-source-link" href={content.url} target="_blank" rel="noopener noreferrer">{t('صفحة البرنامج الأصلية')}</a> */}
        </section>
      )}
      <section className="details-card">
        <h2 className="details-section-title">
          <Images size={20} className="title-icon" />
          {t("معرض الدورات السابقة")}
        </h2>
        {gallery.length ? (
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
      <section className="details-card">
        <h2 className="details-section-title">
          <MessageSquareQuote size={20} className="title-icon" />
          {t("انطباعات المشاركين بعد إنهاء الدورة")}
        </h2>
        {content?.testimonials.length ? (
          <div className="course-testimonials" lang="ar" dir="rtl">
            {content.testimonials.map((review, i) => (
              <figure className="course-testimonial" key={i}>
                <blockquote>{review.quote}</blockquote>
                <figcaption>
                  <span className="course-review-avatar" aria-hidden="true">
                    {review.name.charAt(0)}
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
      <section className="details-card">
        <h2 className="details-section-title">
          <CircleHelp size={20} className="title-icon" />
          {t("الأسئلة الشائعة")}
        </h2>
        <div
          className="course-faq"
          lang={content ? "ar" : language}
          dir={content ? "rtl" : undefined}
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
