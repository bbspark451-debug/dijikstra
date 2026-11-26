import type { MouseEvent } from "react";
import { ArrowLeft, ShieldCheck } from "lucide-react";

interface HeroProps {
  onPrimaryClick?: (e: MouseEvent<HTMLAnchorElement>) => void;
}

const avatars = [
  "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&q=80",
  "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=120&q=80",
  "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=120&q=80",
];

export function HeroSection({ onPrimaryClick }: HeroProps) {
  return (
    <div dir="rtl" className="w-full bg-white text-black text-right border-b border-neutral-100">
      <div className="container-page py-12 md:py-16 lg:py-20 space-y-12 md:space-y-16">
        {/* ============ HERO ============ */}
        <section aria-labelledby="hero-title" className="max-w-3xl space-y-6">
       
          <h1
            id="hero-title"
            className="text-3xl leading-tight sm:text-4xl sm:leading-tight lg:text-5xl lg:leading-[1.18] font-extrabold text-black tracking-tight"
          >
            تعرضت لخدمة سيئة أو احتيال من شركة؟
            <span className="block text-neutral-500 mt-2">
              وثّق شكواك بشكل منظم .
            </span>
          </h1>

          <p className="max-w-xl text-base sm:text-lg text-neutral-600 leading-relaxed">
            نساعدك في صياغة البلاغ وتنظيمه ومتابعة حالته، بسرية وبخطوات واضحة.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 pt-1">
            <a
              href="#complaint-form"
              onClick={onPrimaryClick}
              className="group inline-flex items-center justify-center gap-3 rounded-full bg-black text-white px-7 py-3.5 text-sm sm:text-base font-bold transition-all duration-200 hover:bg-neutral-800 hover:shadow-md focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-black/20"
            >
              <span>قدّم شكواك الآن مجانًا</span>
              <ArrowLeft
                className="h-5 w-5 transition-transform group-hover:-translate-x-1"
                aria-hidden="true"
              />
            </a>
            <a
              href="#how-it-works"
              className="inline-flex items-center justify-center rounded-full border border-neutral-300 bg-white text-black px-6 py-3.5 text-sm sm:text-base font-semibold transition-colors duration-200 hover:bg-neutral-50 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-black/10"
            >
              كيف تتم الإجراءات
            </a>
          </div>
        </section>

        {/* ============ شريط البطاقات (من اليمين لليسار) ============ */}
        <section aria-label="أبرز المؤشرات والخدمات" className="pt-2">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {/* 1. بطاقة الشكاوى المحلولة مع دوائر الأشخاص */}
            <div className="relative min-h-[132px] overflow-hidden rounded-2xl bg-neutral-100 border border-neutral-200/80 p-5 flex flex-col justify-between">
              <div className="relative z-10 flex items-start justify-between gap-3">
                <div>
                  <p className="text-2xl md:text-3xl font-extrabold text-black tracking-tight">
                    +10,000
                  </p>
                  <p className="mt-1 text-xs sm:text-sm font-semibold text-neutral-700">
                    شكوى تم تنظيمها ومعالجتها
                  </p>
                </div>

                {/* ثلاث دوائر للأشخاص */}
                <div className="flex -space-x-2 space-x-reverse shrink-0" aria-hidden="true">
                  {avatars.map((src, i) => (
                    <img
                      key={i}
                      src={src}
                      alt=""
                      className="h-9 w-9 rounded-full object-cover ring-2 ring-white shadow-xs"
                    />
                  ))}
                </div>
              </div>

              <p className="relative z-10 mt-3 text-[11px] font-medium text-neutral-500">
                ثقة مستخدمين في مختلف القطاعات
              </p>
            </div>

            {/* 2. بطاقة الخلفية الأولى (/1.png) */}
            <div className="relative min-h-[132px] overflow-hidden rounded-2xl border border-neutral-200 p-5 flex flex-col justify-between text-black">
              <img
                src="/1.png"
                alt=""
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 h-full w-full object-cover"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-white/80 backdrop-blur-[1px]"
              />
              <p className="relative z-10 text-2xl md:text-3xl font-extrabold tracking-tight text-black">
                مجاناً
              </p>
              <p className="relative z-10 mt-1 text-xs sm:text-sm font-bold text-neutral-800">
                تقديم الشكوى بدون أي رسوم
              </p>
            </div>

            {/* 3. بطاقة الخلفية الثانية (/2.png) */}
            <div className="relative min-h-[132px] overflow-hidden rounded-2xl border border-neutral-200 p-5 flex flex-col justify-between text-black">
              <img
                src="/2.png"
                alt=""
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 h-full w-full object-cover"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-white/80 backdrop-blur-[1px]"
              />
              <p className="relative z-10 text-2xl md:text-3xl font-extrabold tracking-tight text-black">
                24 ساعة
              </p>
              <p className="relative z-10 mt-1 text-xs sm:text-sm font-bold text-neutral-800">
                مدة المراجعة والتنفيذ
              </p>
            </div>

            {/* 4. البطاقة الداكنة مع الخلفية الثالثة (/3.png) */}
            <div className="relative min-h-[132px] overflow-hidden rounded-2xl bg-black p-5 flex flex-col justify-between text-white">
              <img
                src="/3.png"
                alt=""
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-45"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/55 to-black/40"
              />
              <p className="relative z-10 text-2xl md:text-3xl font-extrabold tracking-tight text-white">
                3 خطوات
              </p>
              <p className="relative z-10 mt-1 text-xs sm:text-sm font-semibold text-neutral-200">
                لتقديم شكواك ومتابعتها
              </p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}