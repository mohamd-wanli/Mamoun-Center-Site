import { t } from "../i18n/index.js";

export const studentOpinions = [
  {
    id: 1,
    name: t("محمد العلي"),
    course: t("الإلكترونيات والصيانة"),
    quote: t(
      "كنت مفكرة الصيانة صعبة، بس مع التطبيق خطوة بخطوة صرت أعرف من وين بلش بتشخيص العطل، مو بس جرب عشوائي.",
    ),
    sample: true,
  },
  {
    id: 2,
    name: t("يزن الحسن"),
    course: t("التصميم الغرافيكي"),
    quote: t(
      "عنجد استفدت من الشغل على مشاريع متنوعة بالدورة؛ صرت رتب أفكاري وأطلع بتصاميم أحلى، وضفت شغلي عالبورتفوليو.",
    ),
    sample: true,
  },
  {
    id: 3,
    name: t("سارة درويش"),
    course: t("الخياطة وتصميم الأزياء"),
    quote: t(
      "أكتر شي حبيته إنو بلشنا من اختيار القماش ورسم الباترون لحد الخياطة. هلأ صرت نفذ أفكاري بإيدي وبثقة أكبر.",
    ),
    sample: true,
  },
  {
    id: 4,
    name: t("عمر الخطيب"),
    course: t("إدارة الأعمال"),
    quote: t(
      "الدورة كانت عملية وخفيفة، والأمثلة من واقع الشغل وضحتلي كيف نظم وقتي وخططي واتعامل مع أمور الإدارة اليومية.",
    ),
    sample: true,
  },
];

export const centerNews = [];
import award1 from "../assets/images/awards/award-1.jpg";
import award2 from "../assets/images/awards/award-2.jpg";
import award3 from "../assets/images/awards/award-3.jpg";
import award4 from "../assets/images/awards/award-4.jpg";
import award5 from "../assets/images/awards/award-5.jpg";
import award6 from "../assets/images/awards/award-6.jpg";
export const centerAwards = [
  {
    image: award1,
    title: t("درع جامعة أدنبرة"),
    detail: t("اسكتلندا · 2004"),
  },
  {
    image: award2,
    title: t("الجائزة الدولية للتميز وبرستيج الأعمال"),
    detail: t("نيويورك · 2007"),
  },
  {
    image: award3,
    title: t("الجائزة الذهبية الأمريكية للجودة"),
    detail: t("نيويورك · 1998"),
  },
  {
    image: award4,
    title: t("الجائزة العالمية الألفية للتميز"),
    detail: t("مدريد · 2000"),
  },
  {
    image: award5,
    title: t("درع جامعة سندرلاند البريطانية"),
    detail: t("المملكة المتحدة · 2001"),
  },
  {
    image: award6,
    title: t("درع معهد تكنولوجيا المعلومات"),
    detail: t("مركز المعلومات واتخاذ القرار · مصر"),
  },
];
