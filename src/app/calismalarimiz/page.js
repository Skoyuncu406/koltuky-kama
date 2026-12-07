import Link from "next/link";

import {
  ArrowUpRight,
  ArrowLeft,
  ChevronRight,
  Home,
  Phone,
} from "lucide-react";

import WorksGallery from "@/components/ui/WorksGallery";

import { works } from "@/data/works";

import { company, whatsappLink } from "@/data/company";

/* ========================================
   PAGE METADATA
======================================== */

export const metadata = {
  title: "Tüm Çalışmalarımız | Aras Temizlik",

  description:
    "Aras Temizlik koltuk, halı ve araç koltuğu temizliği öncesi ve sonrası görsel karşılaştırmalarını inceleyin.",
};

/* ========================================
   ALL WORKS PAGE
======================================== */

export default function WorksPage() {
  return (
    <main
      className="
        relative isolate
        min-h-screen
        w-full
        overflow-hidden
      "
    >
      {/* ========================================
          PAGE HEADER
      ======================================== */}

      <section
        className="
          relative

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
                inline-flex items-center
                gap-2

                transition-colors
                hover:text-brand
              "
            >
              <Home size={15} strokeWidth={1.7} />
              Anasayfa
            </Link>

            <ChevronRight size={13} strokeWidth={1.6} aria-hidden="true" />

            <span aria-current="page" className="text-brand">
              Tüm Çalışmalarımız
            </span>
          </nav>

          {/* EYEBROW */}

          <div
            className="
              mt-10

              flex items-center
              gap-3

              text-[10px]
              font-semibold

              tracking-[0.18em]
              text-brand

              md:text-[11px]
            "
          >
            <span
              aria-hidden="true"
              className="
                h-px w-8
                bg-brand
              "
            />
            ARAS TEMİZLİK
          </div>

          {/* PAGE TITLE */}

          <h1
            className="
              mt-5

              max-w-[1050px]

              font-heading
              font-bold

              text-[clamp(36px,5.5vw,82px)]

              leading-[1.08]
              tracking-[-0.06em]

              text-brand-dark
            "
          >
            Temizliğin farkını
            <span className="block text-brand">kendi gözlerinizle görün.</span>
          </h1>

          {/* PAGE DESCRIPTION */}

          <p
            className="
              mt-6

              max-w-[680px]

              border-l-2 border-brand

              pl-4

              text-[15px]
              leading-[1.85]

              text-[#526478]

              md:text-[17px]
            "
          >
            Koltuk, halı ve araç koltuğu temizliğine ilişkin öncesi ve sonrası
            görsel karşılaştırmalarını keşfedin.
          </p>
        </div>
      </section>

      {/* ========================================
          ALL WORKS GALLERY
      ======================================== */}

      <section
        aria-labelledby="works-title"
        className="
          py-12

          md:py-16
          xl:py-24
        "
      >
        <div className="site-container">
          {/* GALLERY HEADER */}

          <div
            className="
              mb-8

              flex flex-wrap
              items-end
              justify-between

              gap-5

              md:mb-12
            "
          >
            <div className="min-w-0">
              <span
                className="
                  text-[10px]
                  font-semibold

                  tracking-[0.17em]

                  text-brand
                "
              >
                ÖNCESİ & SONRASI
              </span>

              <h2
                id="works-title"
                className="
                  mt-3

                  font-heading
                  font-bold

                  text-[clamp(27px,3.5vw,48px)]

                  tracking-[-0.05em]
                  leading-[1.15]

                  text-brand-dark
                "
              >
                Tüm Çalışmalarımız
              </h2>
            </div>

            {/* WORK COUNT */}

            <span
              className="
                border-b border-brand/20

                pb-2

                text-[13px]
                font-medium

                text-brand
              "
            >
              {String(works.length).padStart(2, "0")} Karşılaştırma
            </span>
          </div>

          {/* REPRESENTATIVE IMAGE NOTICE */}

          <p
            className="
              mb-6

              text-[12px]
              leading-relaxed

              text-muted
            "
          >
            Görseller temsili olup temizlik öncesi ve sonrası görünümü
            örneklemek amacıyla sunulmaktadır.
          </p>

          {/* EXISTING GALLERY COMPONENT */}

          <WorksGallery works={works} />

          {/* RETURN TO HOMEPAGE */}

          <div
            className="
              mt-10

              flex justify-start

              md:mt-14
            "
          >
            <Link
              href="/#oncesi-sonrasi"
              className="
                group

                inline-flex
                items-center gap-3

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
                className="
                  transition-transform
                  duration-300

                  motion-safe:group-hover:-translate-x-1
                "
              />
              Anasayfaya Dön
            </Link>
          </div>
        </div>
      </section>

      {/* ========================================
          CONTACT CTA
      ======================================== */}

      <section
        className="
          relative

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

                text-[clamp(28px,3vw,46px)]

                leading-[1.15]
                tracking-[-0.05em]

                text-brand-dark
              "
            >
              Sizin yaşam alanınız da
              <span className="block text-brand">bu özeni hak ediyor.</span>
            </h2>

            <p
              className="
                mt-4

                max-w-[530px]

                text-[14px]
                leading-relaxed

                text-muted

                md:text-[16px]
              "
            >
              Temizlik hizmetlerimiz hakkında bilgi almak ve teklif oluşturmak
              için bizimle iletişime geçin.
            </p>
          </div>

          {/* CTA BUTTONS */}

          <div
            className="
              flex flex-wrap
              items-center

              gap-3
            "
          >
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
              Hemen Teklif Al
              <ArrowUpRight size={18} strokeWidth={1.7} aria-hidden="true" />
            </a>

            <a
              href={company.phoneHref}
              className="
                inline-flex
                items-center
                justify-center

                gap-2.5

                rounded-[10px]

                border border-brand/30

                bg-white/65

                px-5 py-4

                text-[13px]
                font-semibold

                text-brand-dark

                transition-colors
                duration-200

                hover:border-brand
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
