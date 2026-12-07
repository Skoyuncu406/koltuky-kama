
import Link from "next/link";

import {
  ArrowUpRight,
  ArrowUp,
  Phone,
  Mail,
  MapPin,
} from "lucide-react";

import {
  company,
  whatsappLink,
} from "@/data/company";

import { contact } from "@/data/contact";

import {
  services,
  getServiceHref,
} from "@/data/services";


/* ========================================
   QUICK NAVIGATION LINKS
======================================== */

const quickLinks = [
  ["Anasayfa", "/#anasayfa"],
  ["Hakkımızda", "/#hakkimizda"],
  ["Hizmetlerimiz", "/#hizmetlerimiz"],
  ["Öncesi & Sonrası", "/#oncesi-sonrasi"],
  ["Tüm Çalışmalarımız", "/calismalarimiz"],
  ["İletişim", "/#iletisim"],
];


/* ========================================
   LEGAL LINKS
======================================== */

const legalLinks = [
  ["KVKK Aydınlatma Metni", "/kvkk"],
  ["Çerez Politikası", "/cerez-yonetimi#cerez-politikasi"],
  ["Çerez Yönetimi", "/cerez-yonetimi"],
];


const linkStyle = `
  group inline-flex items-start gap-2

  text-[13px] leading-relaxed
  text-[#c4d2e3]

  transition-colors duration-300

  hover:text-white

  focus-visible:outline
  focus-visible:outline-offset-4
  focus-visible:outline-[#93c5fd]
`;


/* ========================================
   SOCIAL MEDIA ICONS
======================================== */

function SocialIcon({ name }) {
  if (name === "Instagram") {
    return (
      <svg
        viewBox="0 0 24 24"
        width="19"
        height="19"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        aria-hidden="true"
      >
        <rect
          x="2.5"
          y="2.5"
          width="19"
          height="19"
          rx="5"
        />

        <circle
          cx="12"
          cy="12"
          r="4.2"
        />

        <circle
          cx="17.8"
          cy="6.3"
          r="1"
          fill="currentColor"
          stroke="none"
        />
      </svg>
    );
  }

  const paths = {
    Facebook:
      "M14 22v-9h3l.5-4H14V6.5C14 5.3 14.3 5 15.7 5H18V1.4C17.6 1.3 16.3 1 14.8 1 11.4 1 9 3 9 6.7V9H6v4h3v9h5Z",

    TikTok:
      "M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.9 2.9 0 1 1-2-2.75V9.4a6.35 6.35 0 1 0 5.45 6.27V8.76a8.27 8.27 0 0 0 4.84 1.55V6.86c-.36 0-.72-.06-1.07-.17Z",

    YouTube:
      "M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31.2 31.2 0 0 0 0 12a31.2 31.2 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31.2 31.2 0 0 0 24 12a31.2 31.2 0 0 0-.5-5.8ZM9.6 15.6V8.4L15.8 12l-6.2 3.6Z",
  };

  return (
    <svg
      viewBox="0 0 24 24"
      width="19"
      height="19"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d={paths[name]} />
    </svg>
  );
}


/* ========================================
   FOOTER CONTACT ITEM
======================================== */

function FooterContact({
  icon: Icon,
  href,
  children,
  external = false,
}) {
  return (
    <a
      href={href}
      target={external ? "_blank" : undefined}
      rel={
        external
          ? "noopener noreferrer"
          : undefined
      }
      className={`${linkStyle} min-w-0`}
    >
      <Icon
        size={18}
        strokeWidth={1.6}
        aria-hidden="true"
        className="
          mt-0.5 shrink-0
          text-[#93c5fd]
        "
      />

      <span
        className="
          min-w-0 break-words
          [overflow-wrap:anywhere]
        "
      >
        {children}
      </span>
    </a>
  );
}


/* ========================================
   FOOTER COMPONENT
======================================== */

export default function Footer() {
  const email = contact.email || company.email;

  const socials = [
    ["Instagram", contact.instagram],
    ["Facebook", contact.facebook],
    ["TikTok", contact.tiktok],
    ["YouTube", contact.youtube],
  ].filter(
    ([, href]) =>
      typeof href === "string" &&
      /^https:\/\//i.test(href)
  );

  const year = new Date().getFullYear();

  return (
    <footer
      className="
        relative isolate
        w-full overflow-hidden

        bg-[#102c50]
        text-white
      "
    >

      {/* ========================================
          PREMIUM BACKGROUND
      ======================================== */}

      <div
        aria-hidden="true"
        className="
          pointer-events-none
          absolute inset-0 -z-10

          bg-[radial-gradient(ellipse_at_10%_0%,rgba(57,117,184,0.28),transparent_60%),linear-gradient(135deg,#102c50,#142f53_55%,#0c233e)]
        "
      />

      {/* TOP LIGHT REFLECTION */}

      <div
        aria-hidden="true"
        className="
          h-px w-full

          bg-linear-to-r
          from-transparent
          via-[#93c5fd]/70
          to-transparent
        "
      />

      <div className="site-container">

        {/* ========================================
            FOOTER MAIN GRID
        ======================================== */}

        <div
          className="
            grid grid-cols-1
            gap-10 py-12

            md:grid-cols-2
            md:gap-12 md:py-16

            xl:grid-cols-[1.15fr_0.85fr_1fr_1.1fr]
            xl:gap-10 xl:py-20

            2xl:gap-16
          "
        >

          {/* ========================================
              COLUMN 01 - BRAND
          ======================================== */}

          <div className="min-w-0">

            {/* BRAND LOGO */}

            <Link
              href="/#anasayfa"
              aria-label="Aras Temizlik Anasayfa"
              className="
                inline-flex flex-col
                items-start

                text-white

                transition-colors
                duration-300

                hover:text-[#93c5fd]
              "
            >
              <span
                className="
                  font-heading
                  text-[60px] font-extrabold

                  leading-[0.82]
                  tracking-[-0.085em]
                "
              >
                {company.shortName}
              </span>

              <span
                className="
                  mt-3 pl-1

                  text-[10px] font-semibold
                  tracking-[0.37em]
                "
              >
                TEMİZLİK
              </span>
            </Link>

            {/* BRAND DESCRIPTION */}

            <p
              className="
                mt-6 max-w-[300px]

                text-[13px]
                leading-[1.9]

                text-[#c4d2e3]
              "
            >
              Yaşam alanlarınıza hak ettiği özeni
              gösteriyoruz. Temizliği, ferahlığı
              ve konforu yeniden keşfedin.
            </p>

            {/* SOCIAL MEDIA LINKS */}

            {socials.length > 0 && (
              <div
                className="
                  mt-6 flex flex-wrap gap-3
                "
              >
                {socials.map(([name, href]) => (
                  <a
                    key={name}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={name}
                    title={name}
                    className="
                      flex size-11

                      items-center
                      justify-center

                      rounded-full
                      border border-white/25

                      text-[#d6e3f4]

                      transition-all duration-300

                      hover:border-white
                      hover:bg-white
                      hover:text-[#102c50]

                      motion-safe:hover:-translate-y-1

                      focus-visible:outline
                      focus-visible:outline-offset-4
                      focus-visible:outline-[#93c5fd]
                    "
                  >
                    <SocialIcon name={name} />
                  </a>
                ))}
              </div>
            )}
          </div>


          {/* ========================================
              COLUMN 02 - QUICK LINKS
          ======================================== */}

          <nav
            aria-label="Footer hızlı bağlantılar"
            className="min-w-0"
          >
            <h2
              className="
                mb-6 font-heading

                text-[17px]
                font-semibold
                tracking-[-0.025em]

                text-white
              "
            >
              Hızlı Bağlantılar
            </h2>

            <ul className="flex flex-col gap-3.5">
              {quickLinks.map(([label, href]) => (
                <li key={href}>
                  <Link
                    href={href}
                    className={linkStyle}
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>


          {/* ========================================
              COLUMN 03 - SERVICES
          ======================================== */}

          <nav
            aria-label="Footer hizmetler"
            className="min-w-0"
          >
            <h2
              className="
                mb-6 font-heading

                text-[17px]
                font-semibold
                tracking-[-0.025em]

                text-white
              "
            >
              Hizmetlerimiz
            </h2>

            <ul className="flex flex-col gap-3.5">

              {services.slice(0, 5).map((service) => (
                <li key={service.id}>
                  <Link
                    href={getServiceHref(service.slug)}
                    className={linkStyle}
                  >
                    {service.title}
                  </Link>
                </li>
              ))}

              <li>
                <Link
                  href="/hizmetler"
                  className="
                    inline-flex items-center gap-2

                    text-[13px]
                    font-semibold
                    text-[#93c5fd]

                    transition-colors duration-300

                    hover:text-white
                  "
                >
                  Tüm Hizmetlerimiz

                  <ArrowUpRight
                    size={15}
                    aria-hidden="true"
                  />
                </Link>
              </li>
            </ul>
          </nav>


          {/* ========================================
              COLUMN 04 - CONTACT
          ======================================== */}

          <div className="min-w-0">
            <h2
              className="
                mb-6 font-heading

                text-[17px]
                font-semibold
                tracking-[-0.025em]

                text-white
              "
            >
              Bize Ulaşın
            </h2>

            <div className="flex flex-col gap-5">

              {/* PHONE */}

              <FooterContact
                icon={Phone}
                href={company.phoneHref}
              >
                {company.phone}
              </FooterContact>


              {/* EMAIL */}

              {email && (
                <FooterContact
                  icon={Mail}
                  href={`mailto:${email}`}
                >
                  {email}
                </FooterContact>
              )}


              {/* ADDRESS */}

              <FooterContact
                icon={MapPin}
                href={contact.mapsUrl}
                external
              >
                {company.address}
              </FooterContact>


              {/* WHATSAPP CTA */}

              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="
                  group flex
                  min-h-[48px]
                  w-fit max-w-full

                  items-center gap-4

                  rounded-[10px]
                  border border-[#93c5fd]/50

                  px-4 py-3

                  text-[13px]
                  font-semibold text-white

                  transition-all duration-300

                  hover:border-white
                  hover:bg-white
                  hover:text-[#102c50]

                  focus-visible:outline
                  focus-visible:outline-offset-4
                  focus-visible:outline-[#93c5fd]
                "
              >
                WhatsApp · Teklif Al

                <ArrowUpRight
                  size={17}
                  strokeWidth={1.6}
                  className="
                    shrink-0
                    transition-transform

                    motion-safe:group-hover:-translate-y-0.5
                    motion-safe:group-hover:translate-x-0.5
                  "
                  aria-hidden="true"
                />
              </a>
            </div>
          </div>
        </div>


        {/* ========================================
            FOOTER BOTTOM
        ======================================== */}

        <div
          className="
            flex flex-col gap-5

            border-t border-white/15

            py-6

            lg:flex-row
            lg:flex-wrap
            lg:items-center
            lg:justify-between
          "
        >

          {/* COPYRIGHT */}

          <p
            className="
              text-[12px] leading-relaxed
              text-[#c4d2e3]
            "
          >
            © {year} Aras Temizlik.
            Tüm hakları saklıdır.
          </p>


          {/* KVKK & COOKIE LINKS */}

          <nav
            aria-label="Yasal bağlantılar"
            className="
              flex flex-wrap
              gap-x-5 gap-y-3
            "
          >
            {legalLinks.map(([label, href]) => (
              <Link
                key={href}
                href={href}
                className="
                  text-[12px]
                  text-[#c4d2e3]

                  transition-colors duration-300

                  hover:text-white
                  hover:underline

                  focus-visible:outline
                  focus-visible:outline-offset-4
                  focus-visible:outline-[#93c5fd]
                "
              >
                {label}
              </Link>
            ))}
          </nav>


          {/* BACK TO TOP */}

          <a
            href="#top"
            aria-label="Sayfanın başına dön"
            className="
              group inline-flex
              w-fit items-center gap-2

              text-[12px]
              font-medium
              text-[#c4d2e3]

              transition-colors duration-300

              hover:text-white
            "
          >
            Yukarı Çık

            <span
              className="
                flex size-9

                items-center justify-center

                rounded-full
                border border-white/25

                transition-colors duration-300

                group-hover:bg-white
                group-hover:text-[#102c50]
              "
            >
              <ArrowUp
                size={16}
                aria-hidden="true"
              />
            </span>
          </a>
        </div>
      </div>
    </footer>
  );
}
