
import Link from "next/link";

import {
  ArrowUpRight,
  MessageCircle,
} from "lucide-react";

import FaqAccordion from "@/components/ui/FaqAccordion";

import { featuredFaqs } from "@/data/faq";

import { whatsappLink } from "@/data/company";


/* ========================================
   HOMEPAGE FAQ SECTION
======================================== */

export default function FaqSection() {
  return (
    <section
      id="merak-edilen-sorular"
      aria-labelledby="faq-title"

      className="
        relative isolate
        w-full

        border-t border-brand/10

        bg-linear-to-br
        from-[#f8fafc]
        via-[#e8ecf1]
        to-[#d3dce7]

        py-14

        md:py-20
        xl:py-24
      "
    >

      {/* ========================================
          DECORATIVE BACKGROUND NUMBER
      ======================================== */}

      <div
        aria-hidden="true"

        className="
          pointer-events-none

          absolute bottom-0 left-0
          -z-10

          hidden select-none

          font-heading
          text-[320px]
          font-extrabold

          leading-none
          tracking-[-0.1em]

          text-brand/[0.025]

          xl:block
        "
      >
        ?
      </div>


      <div className="site-container">

        <div
          className="
            grid min-w-0

            grid-cols-1

            items-start

            gap-9

            lg:grid-cols-[0.8fr_1.2fr]
            lg:gap-14

            xl:gap-24
          "
        >

          {/* ========================================
              LEFT SIDE - SECTION INTRO
          ======================================== */}

          <div className="min-w-0">

            {/* EYEBROW */}

            <div
              className="
                flex items-center gap-3

                text-[10px]
                font-semibold

                tracking-[0.17em]

                text-brand

                md:text-[11px]
              "
            >
              <span
                aria-hidden="true"

                className="
                  h-px w-7
                  shrink-0

                  bg-brand
                "
              />

              SIKÇA SORULAN SORULAR
            </div>


            {/* SECTION TITLE */}

            <h2
              id="faq-title"

              className="
                mt-5

                font-heading
                font-bold

                text-[clamp(36px,4.1vw,68px)]

                leading-[1.13]
                tracking-[-0.06em]

                text-brand-dark
              "
            >
              Merak edilen

              <span className="block text-brand">
                sorular.
              </span>
            </h2>


            {/* DESCRIPTION */}

            <p
              className="
                mt-5

                max-w-[420px]

                border-l-2
                border-brand

                pl-4

                text-[15px]

                leading-[1.85]

                text-[#526478]

                md:text-[16px]
              "
            >
              Profesyonel temizlik hizmetlerimiz,
              çalışma sürecimiz ve hizmet öncesinde
              merak ettiğiniz konular hakkında
              yanıtlar burada.
            </p>


            {/* DIRECT CONTACT */}

            <div
              className="
                mt-8

                hidden

                items-start
                gap-4

                border-t
                border-brand/15

                pt-7

                lg:flex
              "
            >
              <MessageCircle
                size={25}
                strokeWidth={1.5}
                aria-hidden="true"

                className="
                  shrink-0
                  text-brand
                "
              />

              <div>
                <p
                  className="
                    font-heading
                    text-[15px]
                    font-semibold
                    text-brand-dark
                  "
                >
                  Başka bir sorunuz mu var?
                </p>

                <a
                  href={whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"

                  className="
                    mt-2

                    inline-flex items-center gap-2

                    text-[13px]
                    font-medium

                    text-brand

                    transition-colors

                    hover:text-brand-dark
                    hover:underline
                  "
                >
                  Bize ulaşın

                  <ArrowUpRight
                    size={15}
                    strokeWidth={1.6}
                    aria-hidden="true"
                  />
                </a>
              </div>
            </div>

          </div>


          {/* ========================================
              RIGHT SIDE - FAQ ACCORDION
          ======================================== */}

          <div className="min-w-0">

            <FaqAccordion
              items={featuredFaqs}
              groupName="homepage-faq"
              defaultOpen
            />


            {/* ========================================
                ALL QUESTIONS LINK
            ======================================== */}

            <div
              className="
                mt-7

                flex justify-end

                md:mt-9
              "
            >
              <Link
                href="/sikca-sorulan-sorular"

                className="
                  group

                  inline-flex items-center
                  gap-4

                  border-b border-brand/40

                  pb-2

                  text-[13px]
                  font-semibold

                  text-brand-dark

                  transition-colors
                  duration-300

                  hover:text-brand

                  md:text-[14px]
                "
              >
                Daha Fazla Soru

                <ArrowUpRight
                  size={19}
                  strokeWidth={1.6}
                  aria-hidden="true"

                  className="
                    shrink-0

                    text-brand

                    transition-transform
                    duration-300

                    motion-safe:group-hover:translate-x-1
                    motion-safe:group-hover:-translate-y-1
                  "
                />
              </Link>
            </div>

          </div>

        </div>

      </div>

    </section>
  );
}
