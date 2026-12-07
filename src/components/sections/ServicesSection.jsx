
"use client";

import { useRef } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import ServiceVisual from "@/components/ui/ServiceVisual";

import {
  featuredServices,
  getServiceHref,
} from "@/data/services";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export default function ServicesSection() {
  const sectionRef = useRef(null);

  /* ========================================
     GSAP SCROLL ANIMATION
  ======================================== */

  useGSAP(
    () => {
      const media = gsap.matchMedia();

      media.add(
        "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
        () => {
          gsap.from("[data-services-header]", {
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

          const items = gsap.utils.toArray(
            "[data-service-item]",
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

          gsap.from("[data-services-bottom]", {
            opacity: 0,
            y: 16,
            duration: 0.7,
            ease: "power3.out",

            scrollTrigger: {
              trigger: "[data-services-bottom]",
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
      id="hizmetlerimiz"
      aria-labelledby="services-title"
      className="
        relative isolate w-full
        overflow-hidden

        bg-linear-to-br
        from-[#d7dfe8]
        via-[#f5f7fa]
        to-[#e1e7ef]
      "
    >
      {/* SILVER LIGHT EFFECT */}

      <div
        aria-hidden="true"
        className="
          pointer-events-none
          absolute inset-0 -z-10

          bg-[radial-gradient(ellipse_at_70%_10%,rgba(255,255,255,0.9),transparent_65%)]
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
          data-services-header
          className="
            mb-10 flex flex-col
            gap-5

            lg:mb-14 lg:flex-row
            lg:items-end lg:justify-between
          "
        >
          <div className="min-w-0">
            <div
              className="
                mb-5 flex items-center gap-3
                text-[10px] font-semibold
                uppercase tracking-[0.18em]
                text-brand
              "
            >
              <span
                className="
                  h-px w-8 shrink-0 bg-brand
                "
              />

              <span>Profesyonel Temizlik Hizmetleri</span>
            </div>

            <h2
              id="services-title"
              className="
                font-heading
                text-[clamp(34px,4.3vw,76px)]
                font-bold
                leading-[1.12]
                tracking-[-0.06em]
                text-brand-dark
              "
            >
              Her yaşam alanına

              <span className="block text-brand">
                özel temizlik.
              </span>
            </h2>
          </div>

          <p
            className="
              max-w-[420px]
              border-l border-brand/40
              pl-5 text-[14px]
              leading-[1.85] text-[#44566b]
              md:text-[16px]
            "
          >
            Evinizden aracınıza, yaşam
            alanlarınızın her köşesine hak
            ettiği özeni gösteriyoruz.
            İhtiyacınıza uygun temizlik
            hizmetlerimizi keşfedin.
          </p>
        </div>

        {/* ========================================
            RESPONSIVE SERVICES GRID
        ======================================== */}

        <div
          className="
            grid grid-cols-1
            gap-x-7 gap-y-10

            md:grid-cols-2
            md:gap-y-12

            lg:grid-cols-3

            xl:gap-x-10
            xl:gap-y-14
          "
        >
          {featuredServices.map((service, index) => (
            <article
              key={service.id}
              data-service-item
              className={`
                group min-w-0
                ${index >= 4 ? "hidden md:block" : "block"}
              `}
            >
              <a
                href={getServiceHref(service.slug)}
                className="block"
                aria-label={`${service.title} hizmetini incele`}
              >
                {/* SERVICE IMAGE */}

                <ServiceVisual service={service} />

                {/* SERVICE CONTENT */}

                <div className="pt-5">
                  <h3
                    className="
                      font-heading
                      text-[21px] font-semibold
                      leading-[1.25]
                      tracking-[-0.045em]
                      text-brand-dark

                      transition-colors duration-300
                      group-hover:text-brand

                      xl:text-[25px]
                    "
                  >
                    {service.title}
                  </h3>

                  <p
                    className="
                      mt-3
                      text-[13px] leading-[1.75]
                      text-[#526478]

                      md:min-h-[46px]
                      xl:text-[14px]
                    "
                  >
                    {service.shortDescription}
                  </p>

                  {/* SERVICE DETAIL LINK */}

                  <div
                    className="
                      mt-5 flex items-center
                      justify-between gap-3
                      border-t border-brand/15
                      pt-4
                    "
                  >
                    <span
                      className="
                        text-[12px] font-semibold
                        text-brand
                      "
                    >
                      Hizmeti İncele
                    </span>

                    <span
                      className="
                        flex h-9 w-9 shrink-0
                        items-center justify-center
                        rounded-full
                        border border-brand/20
                        text-brand

                        transition-all duration-400

                        group-hover:border-brand
                        group-hover:bg-brand
                        group-hover:text-white
                      "
                    >
                      <ArrowUpRight
                        size={17}
                        strokeWidth={1.5}
                        aria-hidden="true"
                        className="
                          transition-transform duration-300
                          group-hover:translate-x-0.5
                          group-hover:-translate-y-0.5
                        "
                      />
                    </span>
                  </div>
                </div>
              </a>
            </article>
          ))}
        </div>

        {/* ========================================
            ALL SERVICES BUTTON
        ======================================== */}

        <div
          data-services-bottom
          className="
            mt-12 flex justify-center
            border-t border-brand/15
            pt-10

            md:mt-16 md:pt-12
          "
        >
          <Link
            href="/hizmetler"
            className="
              premium-button
              min-h-[54px]
              rounded-[10px]
              text-[13px] font-semibold
            "
          >
            <span>Tüm Hizmetleri Gör</span>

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
