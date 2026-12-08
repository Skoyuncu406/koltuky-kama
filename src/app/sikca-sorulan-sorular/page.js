import Link from "next/link";

import {
  Home,
  ChevronRight,
  ArrowUpRight,
  ArrowLeft,
  Phone,
} from "lucide-react";

import FaqAccordion from "@/components/ui/FaqAccordion";

import FaqMobileDirectory from "@/components/sections/FaqMobileDirectory";

import { faqCategories, faqs } from "@/data/faq";

import { company, whatsappLink } from "@/data/company";

/* ========================================
   PAGE METADATA
======================================== */

export const metadata = {
  title: "Sıkça Sorulan Sorular | Aras Temizlik",

  description:
    "Aras Temizlik koltuk yıkama, halı yıkama, yatak temizliği ve diğer profesyonel temizlik hizmetleri hakkında sıkça sorulan sorular ve cevapları.",
};

/* ========================================
   FAQ PAGE
======================================== */

export default function FaqPage() {
  return (
    <main
      className="
        relative isolate

        min-h-screen

        w-full
        min-w-0
      "
    >
      {/* ========================================
          MOBILE FAQ DIRECTORY
          BELOW 768PX
      ======================================== */}

      <FaqMobileDirectory />

      {/* ========================================
          DESKTOP & TABLET FAQ
          768PX AND ABOVE
      ======================================== */}

      <div className="hidden md:block">
        {/* ========================================
            DESKTOP PAGE HEADER
        ======================================== */}

        <section
          className="
            border-b border-brand/10

            bg-linear-to-br
            from-[#f8fafc]
            via-[#e8ecf1]
            to-[#d3dce7]

            pt-8 pb-12

            md:pt-12 md:pb-16
            xl:pt-14 xl:pb-20
          "
        >
          <div className="site-container">
            {/* BREADCRUMB */}

            <nav
              aria-label="Sayfa konumu"
              className="
                flex flex-wrap
                items-center gap-2

                text-[12px]
                font-medium

                text-muted
              "
            >
              <Link
                href="/"
                className="
                  inline-flex
                  items-center gap-2

                  transition-colors
                  hover:text-brand
                "
              >
                <Home size={15} strokeWidth={1.7} aria-hidden="true" />
                Anasayfa
              </Link>

              <ChevronRight size={13} strokeWidth={1.6} aria-hidden="true" />

              <span aria-current="page" className="text-brand">
                Sıkça Sorulan Sorular
              </span>
            </nav>

            {/* EYEBROW */}

            <div
              className="
                mt-10

                flex items-center gap-3

                text-[10px]
                font-semibold

                tracking-[0.18em]

                text-brand

                md:text-[11px]
              "
            >
              <span aria-hidden="true" className="h-px w-8 bg-brand" />
              ARAS TEMİZLİK
            </div>

            {/* PAGE TITLE */}

            <h1
              className="
                mt-5

                font-heading
                font-bold

                text-[clamp(36px,5vw,80px)]

                leading-[1.1]
                tracking-[-0.06em]

                text-brand-dark
              "
            >
              Sıkça Sorulan
              <span className="block text-brand">Sorular.</span>
            </h1>

            {/* DESCRIPTION */}

            <p
              className="
                mt-6

                max-w-[650px]

                border-l-2 border-brand

                pl-4

                text-[15px]
                leading-[1.85]

                text-[#526478]

                md:text-[17px]
              "
            >
              Temizlik hizmetlerimiz, çalışma yöntemlerimiz ve hizmet sürecimiz
              hakkında merak ettiğiniz soruların cevaplarını keşfedin.
            </p>

            {/* QUESTION COUNT */}

            <div
              className="
                mt-6

                flex flex-wrap
                items-center gap-3

                text-[12px]
                font-medium

                text-brand
              "
            >
              <span>{faqs.length} Soru</span>

              <span
                aria-hidden="true"
                className="
                  h-px w-5
                  bg-brand/40
                "
              />

              <span>{faqCategories.length} Kategori</span>
            </div>
          </div>
        </section>

        {/* ========================================
            DESKTOP FAQ DIRECTORY
        ======================================== */}

        <section
          aria-label="Soru ve cevaplar"
          className="
            py-12

            md:py-16
            xl:py-24
          "
        >
          <div className="site-container">
            <div
              className="
                grid min-w-0

                grid-cols-1

                items-start

                gap-10

                lg:grid-cols-[260px_minmax(0,1fr)]
                lg:gap-12

                xl:grid-cols-[300px_minmax(0,1fr)]
                xl:gap-20
              "
            >
              {/* ========================================
                  DESKTOP CATEGORY SIDEBAR
              ======================================== */}

              <aside
                className="
                  min-w-0

                  lg:sticky
                  lg:top-[112px]
                "
              >
                <p
                  className="
                    mb-5

                    font-heading
                    text-[18px]
                    font-semibold

                    text-brand-dark
                  "
                >
                  Soru Kategorileri
                </p>

                {/* CATEGORY LINKS */}

                <nav
                  aria-label="Soru kategorileri"
                  className="
                    flex flex-col

                    border-t
                    border-brand/15
                  "
                >
                  {faqCategories.map((category, index) => (
                    <a
                      key={category.id}
                      href={`#${category.id}`}
                      className="
                          group

                          flex items-center
                          justify-between gap-3

                          border-b
                          border-brand/15

                          py-4

                          text-[14px]
                          font-medium

                          text-brand-dark

                          transition-colors
                          hover:text-brand
                        "
                    >
                      <span
                        className="
                            flex min-w-0
                            items-center gap-3
                          "
                      >
                        <span
                          className="
                              shrink-0

                              text-[10px]
                              text-muted
                            "
                        >
                          {String(index + 1).padStart(2, "0")}
                        </span>

                        <span>{category.title}</span>
                      </span>

                      <ArrowUpRight
                        size={16}
                        strokeWidth={1.5}
                        aria-hidden="true"
                        className="
                            shrink-0

                            text-brand

                            transition-transform

                            motion-safe:group-hover:translate-x-0.5
                            motion-safe:group-hover:-translate-y-0.5
                          "
                      />
                    </a>
                  ))}
                </nav>
              </aside>

              {/* ========================================
                  DESKTOP ALL FAQ CATEGORIES
              ======================================== */}

              <div
                className="
                  flex min-w-0
                  flex-col

                  gap-12

                  md:gap-16
                  xl:gap-20
                "
              >
                {faqCategories.map((category, index) => (
                  <section
                    key={category.id}
                    id={category.id}
                    aria-labelledby={`${category.id}-title`}
                  >
                    {/* CATEGORY HEADER */}

                    <div
                      className="
                          mb-6

                          flex flex-wrap

                          items-end
                          justify-between

                          gap-3
                        "
                    >
                      <div className="min-w-0">
                        <span
                          className="
                              text-[10px]
                              font-semibold

                              tracking-[0.15em]

                              text-brand
                            "
                        >
                          SORULAR / {String(index + 1).padStart(2, "0")}
                        </span>

                        {/* CATEGORY TITLE */}

                        <h2
                          id={`${category.id}-title`}
                          className="
                              mt-2

                              font-heading
                              font-bold

                              text-[clamp(26px,3vw,40px)]

                              leading-[1.2]
                              tracking-[-0.045em]

                              text-brand-dark
                            "
                        >
                          {category.title}
                        </h2>
                      </div>

                      {/* CATEGORY COUNT */}

                      <span
                        className="
                            shrink-0

                            text-[12px]
                            text-muted
                          "
                      >
                        {category.questions.length} Soru
                      </span>
                    </div>

                    {/* CATEGORY ACCORDION */}

                    <FaqAccordion
                      items={category.questions}
                      groupName={`faq-${category.id}`}
                      startIndex={faqCategories
                        .slice(0, index)
                        .reduce(
                          (total, item) => total + item.questions.length,
                          0,
                        )}
                    />
                  </section>
                ))}

                {/* ========================================
                    BACK TO HOMEPAGE
                ======================================== */}

                <Link
                  href="/#merak-edilen-sorular"
                  className="
                    group

                    inline-flex
                    items-center gap-3

                    self-start

                    text-[13px]
                    font-semibold

                    text-brand-dark

                    transition-colors

                    hover:text-brand
                  "
                >
                  <ArrowLeft
                    size={17}
                    strokeWidth={1.7}
                    aria-hidden="true"
                    className="
                      transition-transform

                      motion-safe:group-hover:-translate-x-1
                    "
                  />
                  Anasayfaya Dön
                </Link>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* ========================================
          SHARED CONTACT CTA
          MOBILE & DESKTOP
      ======================================== */}

      <section
        className="
          border-t border-brand/10

          bg-linear-to-br
          from-[#f5f7fa]
          via-[#e8ecf1]
          to-[#cbd5e1]

          py-12

          md:py-16
          xl:py-20
        "
      >
        <div
          className="
            site-container

            flex flex-col

            items-start
            justify-between

            gap-8

            lg:flex-row
            lg:items-center
          "
        >
          {/* CONTACT CONTENT */}

          <div className="min-w-0">
            <span
              className="
                text-[10px]
                font-semibold

                tracking-[0.17em]

                text-brand
              "
            >
              ARAS TEMİZLİK
            </span>

            <h2
              className="
                mt-3

                font-heading
                font-bold

                text-[clamp(28px,3.5vw,48px)]

                leading-[1.15]
                tracking-[-0.05em]

                text-brand-dark
              "
            >
              Aradığınız cevabı
              <span className="block text-brand">bulamadınız mı?</span>
            </h2>

            <p
              className="
                mt-4

                max-w-[520px]

                text-[15px]
                leading-relaxed

                text-muted
              "
            >
              Temizlik hizmetlerimiz hakkında diğer sorularınız için bizimle
              iletişime geçebilirsiniz.
            </p>
          </div>

          {/* ========================================
              CONTACT BUTTONS
          ======================================== */}

          <div
            className="
              flex flex-wrap

              items-center

              gap-3
            "
          >
            {/* WHATSAPP BUTTON */}

            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="
                premium-button

                rounded-[10px]

                text-[13px]
                font-medium
              "
            >
              Bize Ulaşın
              <ArrowUpRight size={18} strokeWidth={1.6} aria-hidden="true" />
            </a>

            {/* PHONE BUTTON */}

            <a
              href={company.phoneHref}
              className="
                inline-flex

                items-center
                justify-center

                gap-3

                rounded-[10px]

                border border-brand/30

                bg-white/60

                px-5 py-4

                text-[13px]
                font-semibold

                text-brand-dark

                transition-colors

                hover:bg-brand
                hover:text-white
              "
            >
              <Phone size={17} strokeWidth={1.7} aria-hidden="true" />
              Bizi Arayın
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
