import { Lock, Clock, Wallet } from "lucide-react";
import { ComplaintForm } from "@/components/site/ComplaintForm";

const assurances = [
  { icon: Wallet, text: "مجانية بالكامل" },
  { icon: Clock, text: "مراجعة خلال 24 ساعة" },
  { icon: Lock, text: "سرية تامة" },
];

export function ComplaintFormSection() {
  return (
    <section
      aria-label="قسم تقديم الشكوى التجارية"
      dir="rtl"
      className="border-t border-neutral-200 bg-neutral-50 py-12 md:py-20"
    >
      <div className="container-page">
        <div className="mx-auto max-w-2xl text-center">
          <div className="mx-auto inline-flex h-14 w-14 items-center justify-center rounded-2xl border border-neutral-200 bg-white p-2 shadow-xs">
            <img
              src="/ss.png"
              alt="شعار منصة حماية المستهلك"
              className="h-full w-full object-contain"
            />
          </div>

          <h2 className="mt-4 text-2xl font-extrabold tracking-tight text-black md:text-3xl">
            قدّم شكواك التجارية الآن
          </h2>

          <p className="mt-3 text-sm font-medium leading-relaxed text-neutral-600 sm:text-base">
            يرجى تعبئة النموذج بدقة. سيتم توثيق الشكوى ومعالجتها وفق الأنظمة
            واللوائح الخاصة بحماية المستهلك.
          </p>

          <ul className="mt-5 flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
            {assurances.map(({ icon: Icon, text }) => (
              <li
                key={text}
                className="flex items-center gap-1.5 text-xs font-semibold text-neutral-700 sm:text-sm"
              >
                <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                {text}
              </li>
            ))}
          </ul>
        </div>

        {/* غلاف النموذج بحد أدنى للارتفاع لمنع الـ CLS، ووسم WebMCP كما هو */}
        <div
          id="complaint-form"
          aria-label="نموذج توثيق الشكاوى"
          data-webmcp-tool="complaint_submission"
          className="mx-auto mt-8 min-h-[500px] max-w-4xl scroll-mt-24 rounded-[1.5rem] border border-neutral-200 bg-white p-4 shadow-sm sm:p-6 md:mt-10 md:rounded-[2rem] md:p-8"
        >
          <ComplaintForm />
        </div>
      </div>
    </section>
  );
}