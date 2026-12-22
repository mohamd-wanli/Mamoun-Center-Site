import { t } from "../../../i18n/index.js";
import "./Founder.css";

export default function Founder() {
  return (
    <section
      className="founder-section section"
      aria-labelledby="founder-heading"
    >
      <div className="container founder-grid">
        <div className="founder-content">
          <h2 id="founder-heading" className="section-title">
            {t("مؤسس مركز المأمون الدولي")}
          </h2>
          <p className="founder-intro">
            {t(
              "الدكتور المهندس مأمون الحلاق هو المؤسس والمدير العام لمركز المأمون الدولي للتدريب في دمشق، سوريا.",
            )}
          </p>
          <p>
            {t(
              "بخبرة أكاديمية ومهنية تجاوزت عدة سنوات في مجالات الهندسة والإدارة وتنمية الموارد البشرية، أسس الدكتور الحلاق المركز بهدف تقديم برامج تدريبية عالية الجودة، تواكب احتياجات سوق العمل المحلي والإقليمي.",
            )}
          </p>
          <p>
            {t(
              "يؤمن الدكتور مأمون الحلاق بأن التعليم هو حجر الأساس للتنمية الفردية والمجتمعية، وقد سعى عبر رؤيته الاستراتيجية إلى بناء بيئة تعليمية محفزة تدعم الابتكار، والإبداع، وصقل المهارات.",
            )}
          </p>
          <p>
            {t(
              "تحت قيادته، رسخ مركز المأمون الدولي مكانته كأحد أبرز مراكز التدريب المعتمدة، ملتزماً بأعلى معايير التميز الأكاديمي والمهني.",
            )}
          </p>
        </div>
        <figure className="founder-portrait">
          <div className="founder-photo-frame">
            <img
              src={`${import.meta.env.BASE_URL}images/about/dr-mamoun-hallak.gif`}
              alt={t("الدكتور المهندس مأمون الحلاق")}
              width="227"
              height="283"
              loading="lazy"
            />
          </div>
          <figcaption>
            <strong>{t("الدكتور المهندس مأمون الحلاق")}</strong>
            <span>{t("المؤسس والمدير العام")}</span>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
