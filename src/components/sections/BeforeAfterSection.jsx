
"use client";

import { useRef } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import WorksGallery from "@/components/ui/WorksGallery";
import { featuredWorks } from "@/data/works";

gsap.registerPlugin(useGSAP, ScrollTrigger);

/* ========================================
   BEFORE & AFTER SECTION
======================================== */

export default function BeforeAfterSection() {
  const sectionRef = useRef(null);

  /* ========================================
     GSAP SCROLL ANIMATIONS
  ======================================== */

  useGSAP(
    () => {
      const media = gsap.matchMedia();

      media.add(
        "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
        () => {
          /* HEADER ANIMATION */

          gsap.from("[data-works-header]", {
            opacity: 0,
            y: 25,
            duration: 0.85,
            ease: "power3.out",

            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 82%",
              once: true,
            },
          });

          /* WORK ITEMS ANIMATION */

          const items = gsap.utils.toArray(
            "[data-work-item]",
            sectionRef.current
          );

          items.forEach((item) => {
            gsap.from(item, {
              opacity: 0,
              y: 26,
              duration: 0.85,
              ease: "power3.out",

              scrollTrigger: {
                trigger: item,
                start: "top 92%",
                once: true,
              },
            });
          });

          /* BOTTOM BUTTON ANIMATION */

          gsap.from("[data-works-bottom]", {
            opacity: 0,
            y: 15,
            duration: 0.7,
            ease: "power3.out",

            scrollTrigger: {
              trigger: sectionRef.current.querySelector(
                "[data-works-bottom]"
              ),
              start: "top 95%",
              once: true,
            },
          });
        }
      );

      return () => media.revert();
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      id="oncesi-sonrasi"
      aria-labelledby="before-after-title"
      className="
        relative isolate
        w-full overflow-hidden

        bg-linear-to-br
        from-[#e1e7ef]
        via-[#f8fafc]
        to-[#d7dfe8]
      "
    >
      {/* ========================================
          PREMIUM SILVER BACKGROUND
      ======================================== */}

      <div
        aria-hidden="true"
        className="
          pointer-events-none
          absolute inset-0 -z-10

          bg-[radial-gradient(ellipse_at_25%_15%,rgba(255,255,255,0.9),transparent_65%)]
        "
      />

      <div
        className="
          site-container
          py-14 md:py-20 xl:py-24
        "
      >
        {/* ========================================
            SECTION HEADER
        ======================================== */}

        <div
          data-works-header
          className="
            mb-10 flex flex-col gap-5

            lg:mb-14
            lg:flex-row
            lg:items-end
            lg:justify-between
          "
        >
          <div className="min-w-0">

            {/* EYEBROW */}

            <div
              className="
                mb-5 flex items-center gap-3

                text-[10px]
                font-semibold
                uppercase
                tracking-[0.18em]

                text-brand
              "
            >
              <span
                className="
                  h-px w-8
                  shrink-0 bg-brand
                "
              />

              <span>Seçtiğimiz Çalışmalar</span>
            </div>

            {/* SECTION TITLE */}

            <h2
              id="before-after-title"
              className="
                font-heading

                text-[clamp(34px,4.3vw,76px)]

                font-bold
                leading-[1.12]
                tracking-[-0.06em]

                text-brand-dark
              "
            >
              Farkı kendi gözlerinizle

              <span className="block text-brand">
                görün.
              </span>
            </h2>
          </div>

          {/* SECTION DESCRIPTION */}

          <p
            className="
              max-w-[420px]

              border-l border-brand/40
              pl-5

              text-[14px]
              leading-[1.85]
              text-[#44566b]

              md:text-[16px]
            "
          >
            Temizlik öncesi ve sonrasını
            karşılaştırın. Görsellerin üzerindeki
            kontrolü sağa veya sola sürükleyerek
            farkı kendi gözlerinizle keşfedin.
          </p>
        </div>

        {/* ========================================
            FEATURED BEFORE & AFTER WORKS
        ======================================== */}

        <WorksGallery items={featuredWorks} />

        {/* ========================================
            ALL WORKS BUTTON
        ======================================== */}

        <div
          data-works-bottom
          className="
            mt-12 flex justify-center

            border-t border-brand/15

            pt-10

            md:mt-16
            md:pt-12
          "
        >
          <Link
            href="/calismalarimiz"
            className="
              premium-button

              min-h-[54px]
              rounded-[10px]

              text-[13px]
              font-semibold
            "
          >
            <span>Tüm Çalışmalarımız</span>

            <ArrowUpRight
              size={19}
              strokeWidth={1.6}
              aria-hidden="true"
            />
          </Link>
        </div>
      </div>
    </section>
  );
}
