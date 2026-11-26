"use client";

import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { ArrowLeft, Menu, ShieldCheck, X } from "lucide-react";

const navItems = [
  { to: "/", label: "الرئيسية" },
  { to: "/about", label: "عن المنصة" },
  { to: "/how-it-works", label: "كيف تعمل المنصة" },
  { to: "/faq", label: "الأسئلة الشائعة" },
  { to: "/contact", label: "تواصل معنا" },
] as const;

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      setScrolled(scrollY > 24);

      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight > 0) {
        setProgress(Math.min(100, Math.max(0, (scrollY / docHeight) * 100)));
      }
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // إغلاق قائمة الموبايل عند الضغط على Escape أو تكبير الشاشة
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    const handleResize = () => {
      if (window.innerWidth >= 768) setOpen(false);
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <header
      dir="rtl"
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        scrolled ? "pt-2.5 px-3 sm:px-6" : "pt-0 px-0"
      }`}
    >
      <div
        className={`relative mx-auto transition-all duration-300 ${
          scrolled
            ? "max-w-6xl rounded-2xl border border-neutral-200/90 bg-white/85 backdrop-blur-xl shadow-[0_8px_30px_rgb(0,0,0,0.06)]"
            : "container-page border-b border-neutral-200/80 bg-white/95 backdrop-blur-md"
        }`}
      >
        <div
          className={`flex items-center justify-between px-4 md:px-6 transition-all duration-300 ${
            scrolled ? "h-16" : "h-20"
          }`}
        >
          {/* أقصى اليمين: الشعار واسم المنصة */}
          <div className="flex items-center shrink-0">
            <Link
              to="/"
              onClick={() => setOpen(false)}
              className="group flex items-center gap-3 transition-transform duration-200 active:scale-95"
            >
              <div className="relative flex items-center justify-center rounded-xl bg-neutral-50 p-1.5 border border-neutral-200/70 transition-colors group-hover:border-neutral-300">
                <img
                  src="/kk.png"
                  alt="شعار منصة حماية المستهلك"
                  className="h-8 md:h-9 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
                  // @ts-ignore
                  fetchpriority="high"
                />
              </div>

              <div className="flex flex-col border-r border-neutral-200 pr-3">
                <span className="text-sm md:text-base font-extrabold text-black tracking-tight leading-tight">
                  منصة حماية المستهلك
                </span>
                <span className="text-[10px] md:text-[11px] text-neutral-500 font-medium mt-0.5 leading-none">
                  منصة رقمية لتوثيق الشكاوى
                </span>
              </div>
            </Link>
          </div>

          {/* المنتصف: كبسولة روابط التنقل العصرية */}
          <nav
            aria-label="التنقل الرئيسي"
            className="hidden md:flex items-center gap-1 rounded-full bg-neutral-100/80 p-1 border border-neutral-200/60"
          >
            {navItems.map((n) => (
              <Link
                key={n.to}
                to={n.to}
                className="relative px-3.5 py-1.5 rounded-full text-xs lg:text-sm font-medium text-neutral-600 transition-all duration-200 hover:text-black whitespace-nowrap"
                activeProps={{
                  className:
                    "bg-white text-black font-bold shadow-sm ring-1 ring-black/5",
                }}
                activeOptions={{ exact: n.to === "/" }}
              >
                {n.label}
              </Link>
            ))}
          </nav>

          {/* أقصى اليسار: زر الإجراء الرئيسي + زر الموبايل */}
          <div className="flex items-center gap-2.5">
            <div className="hidden md:flex items-center">
              <Link
                to="/"
                hash="complaint-form"
                className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-black px-5 py-2.5 text-xs lg:text-sm font-bold text-white shadow-sm transition-all duration-300 hover:bg-neutral-800 hover:shadow-md active:scale-95 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-black/20"
              >
                <ShieldCheck
                  className="h-4 w-4 shrink-0 text-white transition-transform duration-300 group-hover:scale-110"
                  aria-hidden="true"
                />
                <span>تقديم شكوى</span>
                <ArrowLeft
                  className="h-3.5 w-3.5 shrink-0 transition-transform duration-200 group-hover:-translate-x-1"
                  aria-hidden="true"
                />
              </Link>
            </div>

            {/* زر القائمة في الموبايل */}
            <button
              type="button"
              className="grid h-10 w-10 place-items-center rounded-full border border-neutral-200 bg-neutral-50 text-black md:hidden transition-all duration-200 hover:bg-neutral-100 active:scale-90"
              aria-label={open ? "إغلاق القائمة" : "فتح القائمة"}
              aria-expanded={open}
              onClick={() => setOpen((v) => !v)}
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* شريط مؤشر التمرير الدقيق أسفل الهيدر */}
        <div
          aria-hidden="true"
          className="absolute bottom-0 right-0 left-0 h-[2px] overflow-hidden rounded-b-2xl bg-transparent"
        >
          <div
            className="h-full bg-black transition-[width] duration-150 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* قائمة الموبايل المنسدلة التفاعلية */}
      <div
        className={`md:hidden mx-auto transition-all duration-300 ease-out overflow-hidden ${
          scrolled ? "max-w-6xl mt-2" : "w-full"
        } ${
          open
            ? "max-h-[460px] opacity-100 translate-y-0"
            : "max-h-0 opacity-0 -translate-y-2 pointer-events-none"
        }`}
      >
        <div
          className={`bg-white/95 backdrop-blur-xl border border-neutral-200 p-4 shadow-xl ${
            scrolled ? "rounded-2xl" : "border-t-0 rounded-b-2xl"
          }`}
        >
          <div className="flex flex-col gap-1">
            {navItems.map((n) => (
              <Link
                key={n.to}
                to={n.to}
                onClick={() => setOpen(false)}
                className="flex items-center justify-between rounded-xl px-4 py-3 text-sm font-medium text-neutral-700 transition-all hover:bg-neutral-100 hover:text-black"
                activeProps={{
                  className: "bg-neutral-100 text-black font-bold",
                }}
                activeOptions={{ exact: n.to === "/" }}
              >
                <span>{n.label}</span>
                <ArrowLeft className="h-4 w-4 text-neutral-400" />
              </Link>
            ))}
          </div>

          <div className="pt-3 mt-3 border-t border-neutral-200/80">
            <Link
              to="/"
              hash="complaint-form"
              onClick={() => setOpen(false)}
              className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-black px-5 py-3.5 text-sm font-bold text-white shadow-sm transition-all hover:bg-neutral-800 active:scale-[0.98]"
            >
              <ShieldCheck className="h-4 w-4 text-white" />
              <span>تقديم شكوى الآن</span>
              <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}