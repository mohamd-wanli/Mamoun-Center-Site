import { t } from "../../i18n/index.js";
import { MapPin, Phone, Mail, ArrowLeft } from "lucide-react";
import { Link } from "../../i18n/navigation.jsx";
import "./Footer.css";

function FacebookIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}
function LinkedinIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
    </svg>
  );
}

function YoutubeIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
    </svg>
  );
}

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-top">
        <div className="footer-grid">
          <div className="footer-col footer-col-brand">
            <div className="footer-brand">
              <span className="footer-brand-logo">
                <img
                  src={`${import.meta.env.BASE_URL}mic.png`}
                  alt={t("شعار المركز")}
                  loading="lazy"
                />
              </span>
              <div className="footer-brand-text">
                <h3> {t("مركز المأمون الدولي")} </h3>
                {/* <span>BRIGHT FUTURE INTERNATIONAL</span> */}
              </div>
            </div>
            <p className="footer-tagline">
              {t(
                "نلهم العقول، نصنع المستقبل. بيئة تدريبية وتعليمية متكاملة تهدف إلى تنمية المهارات الأكاديمية والمهنية.",
              )}{" "}
            </p>
            <div className="footer-socials">
              <a
                href="https://www.facebook.com/MamounInternationalCenter"
                aria-label="Facebook"
                className="social-icon"
              >
                <FacebookIcon />
              </a>
              <a
                href="https://www.instagram.com/micmamoun/"
                aria-label="Instagram"
                className="social-icon"
              >
                <InstagramIcon />
              </a>
              <a
                href="https://www.facebook.com/Mamoun.center1"
                aria-label="Facebook"
                className="social-icon"
              >
                <FacebookIcon />
              </a>
              <a
                href="https://www.linkedin.com/company/mic-syria/home/"
                aria-label="LinkedIn"
                className="social-icon"
              >
                <LinkedinIcon />
              </a>
              <a
                href="https://www.youtube.com/@mamouncenter"
                aria-label="YouTube"
                className="social-icon"
              >
                <YoutubeIcon />
              </a>
            </div>
          </div>

          <div className="footer-col">
            <h4 className="footer-col-title"> {t("روابط سريعة")} </h4>
            <ul className="footer-links">
              <li>
                <Link to="/"> {t("الرئيسية (Home)")} </Link>
              </li>
              <li>
                <Link to="/about"> {t("عن المركز (About Us)")} </Link>
              </li>
              <li>
                <Link to="/courses"> {t("البرامج والدورات (Academics)")} </Link>
              </li>
              <li>
                <Link to="/services"> {t("خدماتنا (Campus Life)")} </Link>
              </li>
              <li>
                <Link to="/student-work"> {t("أعمال الطلاب (Events)")} </Link>
              </li>
              <li>
                <Link to="/contact"> {t("اتصل بنا (Contact Us)")} </Link>
              </li>
            </ul>
          </div>

          <div className="footer-col">
            <h4 className="footer-col-title"> {t("المصادر")} </h4>
            <ul className="footer-links">
              <li>
                <Link to="/student-work"> {t("بوابة المتدرب (Portal)")} </Link>
              </li>
              <li>
                <Link to="/contact"> {t("تسجيل الدخول (Login)")} </Link>
              </li>
              <li>
                <Link to="/courses"> {t("التقويم التدريبي (Calendar)")} </Link>
              </li>
              <li>
                <Link to="/about"> {t("السياسات والشروط (Policies)")} </Link>
              </li>
            </ul>
          </div>

          <div className="footer-col">
            <h4 className="footer-col-title"> {t("تواصل معنا")} </h4>
            <ul className="footer-contact-list">
              <li>
                <MapPin size={18} className="contact-icon" />
                <span> {t("دمشق - جسر فكتوريا - مبنى المأمون")} </span>
              </li>
              <li>
                <Phone size={18} className="contact-icon" />
                <span dir="ltr"> Tel :221226 - 2245987</span>
              </li>
              <li>
                <MapPin size={18} className="contact-icon" />
                <span> {t("دمشق - الحلبوني - مبنى المأمون")} </span>
              </li>
              <li>
                <Phone size={18} className="contact-icon" />
                <span dir="ltr"> Tel :2242499 - 2251366</span>
              </li>

              <li>
                <Mail size={18} className="contact-icon" />
                <a href="mailto:info@mamoun-mic.com">info@mamoun-mic.com</a>
              </li>
            </ul>
          </div>

          <div className="footer-col">
            {/* <h4 className="footer-col-title">النشرة البريدية </h4>
            <p className="footer-newsletter-desc">
              ابقَ على اطلاع بأحدث البرامج والأنشطة والفعاليات.
            </p> */}
            {/* <form
              className="footer-newsletter-form"
              onSubmit={(e) => e.preventDefault()}
            >
              <input
                type="email"
                placeholder="أدخل بريدك الإلكتروني..."
                required
              />
              <button type="submit" aria-label="اشترك">
                <ArrowLeft size={18} />
              </button>
            </form> */}
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container footer-bottom-inner">
          <p>{t("© 2026 مركز المأمون الدولي. جميع الحقوق محفوظة.")} </p>
        </div>
      </div>
    </footer>
  );
}
