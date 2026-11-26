"use client";

import type { MouseEvent } from "react";
import { ArrowLeft, Clock, Lock, ShieldCheck, Wallet, type LucideIcon } from "lucide-react";

export interface FeatureItem {
  code: string;
  icon: LucideIcon;
  title: string;
  desc: string;
  tag: string;
}

export const whyUs: FeatureItem[] = [
  {
    code: "01",
    icon: Wallet,
    title: "خدمة مجانية بالكامل",
    desc: "تقديم البلاغ وتنظيم تفاصيله يتم مجاناً دون أي رسوم أو اشتراكات مخفية على المستهلك.",
    tag: "بدون رسوم",
  },
  {
    code: "02",
    icon: Clock,
    title: "مراجعة خلال 24 ساعة",
    desc: "نبدأ بمراجعة البلاغ وتنظيم بياناته خلال 24 ساعة بآلية واضحة ومباشرة.",
    tag: "استجابة سريعة",
  },
  {
    code: "03",
    icon: ShieldCheck,
    title: "صياغة منظمة وواضحة",
    desc: "نرتب الوقائع والتواريخ والمستندات المرفقة في صياغة متماسكة يسهل قراءتها ومتابعتها.",
    tag: "ترتيب منهجي",
  },
  {
    code: "04",
    icon: Lock,
    title: "سرية وحماية للبيانات",
    desc: "نتعامل مع تفاصيل بلاغك وبياناتك الشخصية بخصوصية عالية والتزام صارم بالسرية.",
    tag: "خصوصية تامة",
  },
];

interface WhyUsSectionProps {
  onPrimaryClick: (e: MouseEvent<HTMLAnchorElement>) => void;
}

export function WhyUsSection({ onPrimaryClick }: WhyUsSectionProps) {
  return (
    <section
      dir="rtl"
      aria-labelledby="why-us-title"
      className="w-full bg-white text-black py-16 md:py-24 border-b border-neutral-200"
    >
      <div className="container-page grid gap-12 lg:grid-cols-12 lg:items-start">
        {/* الجزء الأيمن: العنوان والتعريف والدعوة لاتخاذ إجراء */}
        <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-5">
          <div className="inline-flex items-center gap-2 rounded-full border border-neutral-200 bg-neutral-50 px-3.5 py-1.5 text-xs font-bold text-neutral-800">
            <span className="h-2 w-2 rounded-full bg-black" aria-hidden="true" />
            <span>لماذا تختار المنصة</span>
          </div>

          <h2
            id="why-us-title"
            className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-black leading-tight tracking-tight"
          >
            آلية عمل واضحة تساعدك على توثيق شكواك بثقة
          </h2>

          <p className="text-sm sm:text-base text-neutral-600 leading-relaxed">
            صُممت المنصة لتجعل توثيق الشكاوى ضد الشركات في دولة الإمارات أكثر وضوحاً وتنظيماً،
            منذ لحظة كتابة تفاصيل الواقعة وحتى ترتيبها بصورة عملية وسهلة المتابعة.
          </p>

          <div className="pt-2">
            <a
              href="#complaint-form"
              onClick={onPrimaryClick}
              className="group inline-flex items-center justify-center gap-3 rounded-full bg-black px-7 py-3.5 text-sm font-bold text-white transition-all duration-200 hover:bg-neutral-800 hover:shadow-md focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-black/20"
            >
              <span>ابدأ بتوثيق شكواك</span>
              <ArrowLeft
                className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:-translate-x-1"
                aria-hidden="true"
              />
            </a>
          </div>
        </div>

        {/* الجزء الأيسر: شبكة بطاقات نصية نظيفة بدون صور */}
        <div className="lg:col-span-7 grid gap-4 sm:grid-cols-2">
          {whyUs.map((item) => {
            const Icon = item.icon;
            return (
              <article
                key={item.code}
                className="group relative flex flex-col justify-between rounded-2xl border border-neutral-200 bg-neutral-50/70 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-black/25 hover:bg-white hover:shadow-[0_14px_34px_-12px_rgba(0,0,0,0.08)]"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <div className="grid h-11 w-11 place-items-center rounded-xl border border-neutral-200 bg-white text-black transition-colors duration-300 group-hover:border-black group-hover:bg-black group-hover:text-white">
                      <Icon className="h-5 w-5 shrink-0" aria-hidden="true" />
                    </div>
                    <span className="font-mono text-xs font-bold text-neutral-400 transition-colors group-hover:text-black">
                      /{item.code}
                    </span>
                  </div>

                  <h3 className="mt-5 text-base sm:text-lg font-extrabold text-black tracking-tight">
                    {item.title}
                  </h3>

                  <p className="mt-2 text-xs sm:text-sm leading-relaxed text-neutral-600">
                    {item.desc}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-neutral-200/80 flex items-center justify-between">
                  <span className="text-[11px] font-bold text-neutral-500 group-hover:text-black transition-colors">
                    {item.tag}
                  </span>
                  <span
                    aria-hidden="true"
                    className="h-1.5 w-1.5 rounded-full bg-neutral-300 transition-colors group-hover:bg-black"
                  />
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}