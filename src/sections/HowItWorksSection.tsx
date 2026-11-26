"use client";

import React from "react";

export interface StepItem {
  n: string;
  title: string;
  desc: string;
  icon: React.ReactNode;
}

export const steps: StepItem[] = [
  {
    n: "01",
    title: "تعبئة نموذج الشكوى",
    desc: "إدخال التفاصيل الأساسية والمشكلة وبيانات الشركة المعنية في دقائق.",
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
      </svg>
    ),
  },
  {
    n: "02",
    title: "التدقيق المبدئي للطلب",
    desc: "يقوم الفريق بالتحقق من اكتمال البيانات والأوراق الثبوتية.",
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
  {
    n: "03",
    title: "إصدار رقم مرجعي ومخاطبة الجهة",
    desc: "تسجيل الشكوى رسمياً وإشعار الشركة بالمخالفة أو المشكلة.",
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M7 20l4-16m2 16l4-16M6 9h14M4 15h14" />
      </svg>
    ),
  },
  {
    n: "04",
    title: "متابعة التسوية والحل",
    desc: "تلقي الإشعارات الفورية حول رد الشركة والحلول المقترحة.",
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
  },
];

export function HowItWorksSection() {
  return (
    <section
      id="how-it-works"
      dir="rtl"
      className="relative overflow-hidden bg-gradient-to-b from-gray-50/80 to-white py-20 md:py-28 text-gray-900 border-y border-gray-100"
    >
      <div className="container-page relative z-10">
        {/* العناوين */}
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-[var(--color-brand-red)]/10 px-4 py-1.5 text-xs font-extrabold tracking-wide text-[var(--color-brand-red)]">
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--color-brand-red)]"></span>
            خطوات عمل بسيطة
          </span>
          <h2 className="mt-4 text-3xl font-black tracking-tight md:text-4xl text-gray-900">
            آلية توثيق ومتابعة الشكاوى
          </h2>
          <p className="mt-3 text-sm md:text-base text-gray-600 font-medium leading-relaxed">
            آلية عمل شفافة ومؤتمتة تضمن متابعة حقك برقم مرجعي رسمي خطوة بخطوة.
          </p>
        </div>

        {/* شبكة الخطوات */}
        <div className="relative mt-16">
          {/* خط الربط الأفقي للشاشات الكبيرة */}
          <div
            aria-hidden="true"
            className="hidden lg:block absolute top-11 right-12 left-12 h-[2px] bg-gradient-to-l from-gray-200 via-[var(--color-brand-red)]/30 to-gray-200"
          />

          <ol className="grid gap-6 md:grid-cols-2 lg:grid-cols-4 relative z-10">
            {steps.map((s) => (
              <li
                key={s.n}
                className="group relative flex flex-col justify-between rounded-2xl border border-gray-200/80 bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-[var(--color-brand-red)]/40 hover:shadow-xl hover:shadow-gray-200/50 overflow-hidden"
              >
                {/* شريط علوي يظهر عند التمرير */}
                <div className="absolute inset-x-0 top-0 h-1 bg-[var(--color-brand-red)] scale-x-0 transition-transform duration-300 origin-right group-hover:scale-x-100" />

                <div>
                  {/* الصف العلوي: الأيقونة + رقم الخطوة */}
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gray-50 text-gray-700 border border-gray-100 transition-colors duration-300 group-hover:bg-[var(--color-brand-red)] group-hover:text-white group-hover:border-[var(--color-brand-red)] shadow-xs">
                      {s.icon}
                    </div>

                    <span className="font-mono text-sm font-black tracking-wider text-gray-400 bg-gray-100/80 px-3 py-1 rounded-lg transition-colors duration-300 group-hover:bg-[var(--color-brand-red)]/10 group-hover:text-[var(--color-brand-red)]">
                      {s.n}
                    </span>
                  </div>

                  {/* العنوان والوصف */}
                  <h3 className="text-lg font-bold text-gray-900 group-hover:text-[var(--color-brand-red)] transition-colors">
                    {s.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-gray-600">
                    {s.desc}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}