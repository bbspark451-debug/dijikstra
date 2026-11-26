"use client";

import {
  ArrowUpLeft,
  Building2,
  CreditCard,
  Plane,
  ShoppingCart,
  Smartphone,
  Truck,
  Users,
  Wrench,
  type LucideIcon,
} from "lucide-react";

export interface CategoryItem {
  code: string;
  icon: LucideIcon;
  title: string;
  desc: string;
}

export const categories: CategoryItem[] = [
  {
    code: "01",
    icon: Smartphone,
    title: "شكاوى الاتصالات والإنترنت",
    desc: "عقود الهواتف، مشاكل التغطية، ورسوم الخدمات المضافة بدون إذن.",
  },
  {
    code: "02",
    icon: ShoppingCart,
    title: "التسوق الإلكتروني والمتاجر",
    desc: "المتاجر الإلكترونية، التأخر في التوصيل، وسياسات الإرجاع المضللة.",
  },
  {
    code: "03",
    icon: Building2,
    title: "العقارات والوساطة التجارية",
    desc: "خلافات شركات إدارة العقارات، الرسوم الإدارية، وعقود الوساطة.",
  },
  {
    code: "04",
    icon: Plane,
    title: "السفر والحجوزات السياحية",
    desc: "إلغاء وتأخير الرحلات، مشكلات حجوزات الفنادق، والشركات السياحية.",
  },
  {
    code: "05",
    icon: CreditCard,
    title: "البنوك والخدمات المالية",
    desc: "الرسوم المجحفة، المعاملات غير المصرح بها، والخدمات المصرفية.",
  },
  {
    code: "06",
    icon: Wrench,
    title: "الصيانة والخدمات المنزلية",
    desc: "عقود الصيانة، الأجهزة الكهربائية، والخدمات الفنية غير المطابقة.",
  },
  {
    code: "07",
    icon: Truck,
    title: "تطبيقات التوصيل والنقل",
    desc: "تطبيقات التوصيل الذكية، طلبات الطعام، وخدمات النقل الخاص.",
  },
  {
    code: "08",
    icon: Users,
    title: "خدمات القطاع الخاص الأخرى",
    desc: "الشكاوى العامة ضد الشركات والمراكز التجارية الخاصة بالدولة.",
  },
];

export function CategoriesSection() {
  return (
    <section
      dir="rtl"
      aria-labelledby="categories-title"
      className="w-full bg-white py-16 md:py-24 text-black text-right border-b border-neutral-200"
    >
      <div className="container-page">
        {/* رأس القسم: عنوان على اليمين ووصف مختصر على اليسار */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b border-neutral-200/80">
          <div className="max-w-2xl space-y-3">
            <div className="inline-flex items-center gap-2 rounded-full border border-neutral-200 bg-neutral-50 px-3.5 py-1.5 text-xs font-bold text-neutral-800">
              <span className="h-2 w-2 rounded-full bg-black" aria-hidden="true" />
              <span>القطاعات المشمولة</span>
            </div>
            <h2
              id="categories-title"
              className="text-2xl font-extrabold sm:text-3xl md:text-4xl text-black tracking-tight"
            >
              مجالات الشكاوى التجارية
            </h2>
          </div>

          <p className="max-w-md text-sm sm:text-base text-neutral-600 leading-relaxed">
            اختر المجال الأقرب لمشكلتك؛ نغطي مختلف القطاعات الخاصة في الدولة لتوثيق
            بلاغك بصورة منظمة وواضحة.
          </p>
        </div>

        {/* شبكة القطاعات التفاعلية */}
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((c) => {
            const Icon = c.icon;
            return (
              <a
                key={c.code}
                href="#complaint-form"
                className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-neutral-200 bg-neutral-50/50 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-black hover:bg-white hover:shadow-[0_14px_30px_-12px_rgba(0,0,0,0.09)] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-black/15"
              >
                {/* شريط علوي أسود يظهر بنعومة عند التمرير */}
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-1 bg-black scale-x-0 origin-right transition-transform duration-300 group-hover:scale-x-100"
                />

                <div>
                  {/* الصف العلوي: الأيقونة + رقم القطاع وسهم الانتقال */}
                  <div className="flex items-center justify-between gap-2">
                    <div className="grid h-11 w-11 place-items-center rounded-xl border border-neutral-200 bg-white text-black transition-all duration-300 group-hover:border-black group-hover:bg-black group-hover:text-white">
                      <Icon className="h-5 w-5 shrink-0" aria-hidden="true" />
                    </div>

                    <div className="flex items-center gap-1.5 text-neutral-400 transition-colors group-hover:text-black">
                      <span className="font-mono text-xs font-bold">{c.code}</span>
                      <ArrowUpLeft
                        className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-0.5 group-hover:-translate-y-0.5"
                        aria-hidden="true"
                      />
                    </div>
                  </div>

                  {/* عنوان القطاع */}
                  <h3 className="mt-5 text-base font-extrabold text-black leading-snug">
                    {c.title}
                  </h3>

                  {/* وصف مختصر */}
                  <p className="mt-2 text-xs sm:text-[13px] leading-relaxed text-neutral-600">
                    {c.desc}
                  </p>
                </div>

                {/* تذييل البطاقة التفاعلي */}
                <div className="mt-5 pt-3 border-t border-neutral-200/70 flex items-center justify-between text-[11px] font-bold text-neutral-500 transition-colors group-hover:text-black">
                  <span>توثيق شكوى في هذا القطاع</span>
                  <span className="opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                    ابدأ الآن
                  </span>
                </div>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}