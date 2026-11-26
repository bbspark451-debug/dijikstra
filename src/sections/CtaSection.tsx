import type { MouseEvent } from "react";
import { ArrowLeft, Clock, Lock, Wallet } from "lucide-react";

interface CtaSectionProps {
  onPrimaryClick: (e: MouseEvent<HTMLAnchorElement>) => void;
}

const highlights = [
  { icon: Wallet, text: "مجانية بالكامل" },
  { icon: Clock, text: "مراجعة خلال 24 ساعة" },
  { icon: Lock, text: "سرية تامة" },
];

export function CtaSection({ onPrimaryClick }: CtaSectionProps) {
  return (
    <section
      dir="rtl"
      aria-labelledby="cta-title"
      className="w-full bg-white py-16 md:py-24 text-black"
    >
      <div className="container-page">
        <div className="relative overflow-hidden rounded-[2rem] bg-black px-6 py-12 text-center text-white shadow-xl sm:px-12 md:py-16 lg:px-20">
          {/* نقاط هندسية خفيفة بالخلفية */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:20px_20px] opacity-[0.07]"
          />

          {/* توهج أبيض خافت في الأعلى لإعطاء عمق */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 h-48 w-96 rounded-full bg-white/10 blur-3xl"
          />

          <div className="relative z-10 mx-auto max-w-2xl flex flex-col items-center">
            {/* إطار اللوغو الأبيض ليبرز بوضوح فوق الخلفية السوداء */}
            <div className="inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-white p-2.5 shadow-md">
              <img
                src="/ss.png"
                alt="شعار منصة حماية المستهلك"
                className="h-full w-full object-contain"
              />
            </div>

            <span className="mt-5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3.5 py-1 text-xs font-bold text-neutral-200">
              <span className="h-1.5 w-1.5 rounded-full bg-white" aria-hidden="true" />
              <span>ابدأ خطوتك الأولى الآن</span>
            </span>

            <h2
              id="cta-title"
              className="mt-4 text-2xl font-extrabold tracking-tight text-white sm:text-3xl md:text-4xl leading-tight"
            >
              لا تتنازل عن حقك.. وثّق شكواك الآن بأسلوب منظم وواضح
            </h2>

            <p className="mt-4 max-w-xl text-sm sm:text-base font-medium leading-relaxed text-neutral-300">
              خطوات بسيطة وسريعة لصياغة تفاصيل البلاغ وترتيب المستندات المرفقة بكل سرية ووضوح.
            </p>

            {/* زر الإجراء الرئيسي (أبيض على خلفية سوداء لتباين عالٍ) */}
            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3 w-full sm:w-auto">
              <a
                href="#complaint-form"
                onClick={onPrimaryClick}
                className="group inline-flex w-full sm:w-auto items-center justify-center gap-3 rounded-full bg-white px-8 py-4 text-sm sm:text-base font-bold text-black shadow-sm transition-all duration-200 hover:bg-neutral-200 active:scale-95 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-white/30"
              >
                <span>ابدأ تقديم الشكوى الآن</span>
                <ArrowLeft
                  className="h-5 w-5 shrink-0 transition-transform duration-200 group-hover:-translate-x-1"
                  aria-hidden="true"
                />
              </a>
            </div>

            {/* شريط الضمانات السريعة أسفل الزر */}
            <ul className="mt-8 pt-6 border-t border-white/15 w-full flex flex-wrap items-center justify-center gap-x-6 gap-y-2.5">
              {highlights.map(({ icon: Icon, text }) => (
                <li
                  key={text}
                  className="flex items-center gap-2 text-xs sm:text-sm font-semibold text-neutral-300"
                >
                  <Icon className="h-4 w-4 text-white shrink-0" aria-hidden="true" />
                  <span>{text}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}