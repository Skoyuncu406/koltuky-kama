
"use client";

import { useEffect, useState, useRef } from "react";
import Link from "next/link";

import {
  ArrowUpRight,
  Phone,
} from "lucide-react";

import {
  company,
  whatsappLink,
} from "@/data/company";

import ServicesNav, {
  MobileServicesNav,
} from "./ServicesNav";

import WorksNav, {
  MobileWorksNav,
} from "./WorksNav";



/* ========================================
   NAVIGATION LINKS
======================================== */

const navigation = [
  {
    label: "Anasayfa",
    href: "/#anasayfa",
  },

  {
    label: "Hakkımızda",
    href: "/#hakkimizda",
  },

  {
    label: "Hizmetlerimiz",
    href: "/#hizmetlerimiz",
  },

  {
    label: "Öncesi & Sonrası",
    href: "/#oncesi-sonrasi",
  },

  {
    label: "Sıkça Sorulan Sorular",
    href: "/#merak-edilen-sorular",
  },

  {
    label: "İletişim",
    href: "/#iletisim",
  },
];



/* ========================================
   WHATSAPP ICON
======================================== */

function WhatsAppIcon({
  size = 20,
  className = "",
}) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.074-.297-.149-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.52.149-.174.198-.298.298-.496.099-.199.049-.372-.025-.521-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.075-.792.372-.272.298-1.04 1.016-1.04 2.479s1.065 2.876 1.213 3.074c.149.199 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />

      <path d="M11.999 0C5.372 0 0 5.373 0 12c0 2.12.552 4.19 1.602 6.016L0 24l6.15-1.61A11.95 11.95 0 0 0 12 24c6.627 0 12-5.373 12-12S18.626 0 11.999 0zM12 21.9a9.84 9.84 0 0 1-5.026-1.373l-.36-.214-3.65.956.975-3.557-.235-.376A9.85 9.85 0 0 1 2.1 12c0-5.459 4.441-9.9 9.9-9.9s9.9 4.441 9.9 9.9-4.441 9.9-9.9 9.9z" />
    </svg>
  );
}


/* ========================================
   OPTIMIZED PHONE ICON
======================================== */


/* ========================================
   RESPONSIVE ANIMATED PHONE ICON
======================================== */

function AnimatedPhoneIcon({
  mobile = false,
}) {
  return (
    <span
      className={`
        relative isolate
        inline-flex shrink-0
        items-center justify-center
        overflow-visible

        ${
          mobile
            ? "h-[29px] w-[29px] min-[375px]:h-[36px] min-[375px]:w-[36px]"
            : "h-[38px] w-[38px]"
        }
      `}
    >

      {/* ========================================
          MOBILE & DESKTOP ANIMATED RING
      ======================================== */}

      <span
        aria-hidden="true"
        className={`
          pointer-events-none

          absolute inset-0

          rounded-full

          motion-reduce:hidden

          ${
            mobile
              ? `
                border border-brand/80
                bg-brand/25

                motion-safe:animate-[ping_2.6s_ease-out_infinite]
              `
              : `
                border border-brand/60
                bg-brand/15

                motion-safe:animate-[ping_2.8s_ease-out_infinite]
              `
          }
        `}
      />


      {/* ========================================
          PHONE ICON BACKGROUND
      ======================================== */}

      <span
        className={`
          relative z-10

          flex h-full w-full
          items-center justify-center

          rounded-full

          border border-brand/25

          bg-brand/5
          text-brand

          ${
            mobile
              ? `
                transition-colors
                duration-200

                active:bg-brand
                active:text-white

                motion-reduce:transition-none
              `
              : `
                transition-[transform,background-color,border-color,color]
                duration-300

                group-hover:border-brand
                group-hover:bg-brand
                group-hover:text-white

                motion-safe:group-hover:-translate-y-0.5

                motion-reduce:transition-none
              `
          }
        `}
      >
        <Phone
          size={mobile ? 15 : 17}

          strokeWidth={1.7}

          aria-hidden="true"

          className={`
            ${
              mobile
                ? ""
                : `
                  transition-transform
                  duration-300

                  motion-safe:group-hover:-rotate-12

                  motion-reduce:transition-none
                `
            }
          `}
        />
      </span>
    </span>
  );
}


/* ========================================
   NAVBAR COMPONENT
======================================== */

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  const [menuOpen, setMenuOpen] = useState(false);

  const progressRef = useRef(null);

  const menuButtonRef = useRef(null);


  /* ========================================
     OPTIMIZED SCROLL CONTROL & PROGRESS
  ======================================== */

  useEffect(() => {
    let frameId = null;

    let maxScroll = 0;

    let dimensionsDirty = true;

    let previousScrolled = null;

    let previousProgress = -1;


    /* ========================================
       CALCULATE DOCUMENT DIMENSIONS
    ======================================== */

    const updateDimensions = () => {
      maxScroll = Math.max(
        0,

        document.documentElement.scrollHeight -
          window.innerHeight
      );

      dimensionsDirty = false;
    };


    /* ========================================
       UPDATE SCROLL STATE
    ======================================== */

    const updateScroll = () => {
      frameId = null;


      /* RECALCULATE ONLY WHEN NECESSARY */

      if (dimensionsDirty) {
        updateDimensions();
      }


      /* CURRENT SCROLL POSITION */

      const scrollTop = Math.max(
        0,
        window.scrollY
      );


      /* ========================================
         NAVBAR SHRINK STATE
      ======================================== */

      const nextScrolled = scrollTop > 40;

      if (nextScrolled !== previousScrolled) {
        previousScrolled = nextScrolled;

        setScrolled(nextScrolled);
      }


      /* ========================================
         SCROLL PROGRESS CALCULATION
      ======================================== */

      const progress =
        maxScroll > 0
          ? Math.min(
              1,
              scrollTop / maxScroll
            )
          : 0;


      /* ========================================
         UPDATE PROGRESS BAR
      ======================================== */

      if (
        progressRef.current &&
        progress !== previousProgress
      ) {
        progressRef.current.style.transform =
          `scaleX(${progress})`;

        previousProgress = progress;
      }
    };


    /* ========================================
       REQUEST ANIMATION FRAME
    ======================================== */

    const scheduleUpdate = () => {
      if (frameId !== null) return;

      frameId = window.requestAnimationFrame(
        updateScroll
      );
    };


    /* ========================================
       SCROLL EVENT
    ======================================== */

    const handleScroll = () => {
      scheduleUpdate();
    };


    /* ========================================
       RESIZE EVENT
    ======================================== */

    const handleResize = () => {
      dimensionsDirty = true;

      scheduleUpdate();
    };


    /* ========================================
       INITIAL SCROLL UPDATE
    ======================================== */

    updateScroll();


    /* ========================================
       EVENT LISTENERS
    ======================================== */

    window.addEventListener(
      "scroll",
      handleScroll,
      {
        passive: true,
      }
    );

    window.addEventListener(
      "resize",
      handleResize,
      {
        passive: true,
      }
    );

    window.addEventListener(
      "load",
      handleResize
    );


    /* ========================================
       DOCUMENT RESIZE OBSERVER
    ======================================== */

    const resizeObserver =
      typeof ResizeObserver !== "undefined"
        ? new ResizeObserver(handleResize)
        : null;

    resizeObserver?.observe(document.body);

    resizeObserver?.observe(
      document.documentElement
    );


    /* ========================================
       CLEANUP
    ======================================== */

    return () => {
      window.removeEventListener(
        "scroll",
        handleScroll
      );

      window.removeEventListener(
        "resize",
        handleResize
      );

      window.removeEventListener(
        "load",
        handleResize
      );

      resizeObserver?.disconnect();

      if (frameId !== null) {
        window.cancelAnimationFrame(frameId);
      }
    };
  }, []);


  /* ========================================
     MOBILE MENU CONTROL
  ======================================== */

  useEffect(() => {
    const desktopMedia = window.matchMedia(
      "(min-width: 1280px)"
    );


    /* CLOSE MOBILE MENU ON DESKTOP */

    const handleDesktopChange = () => {
      if (desktopMedia.matches) {
        setMenuOpen(false);
      }
    };


    /* CLOSE WITH ESCAPE KEY */

    const handleEscape = (event) => {
      if (
        event.key === "Escape" &&
        menuOpen
      ) {
        setMenuOpen(false);

        menuButtonRef.current?.focus();
      }
    };


    /* INITIAL BREAKPOINT CHECK */

    handleDesktopChange();


    /* EVENT LISTENERS */

    desktopMedia.addEventListener(
      "change",
      handleDesktopChange
    );

    window.addEventListener(
      "keydown",
      handleEscape
    );


    /* CLEANUP */

    return () => {
      desktopMedia.removeEventListener(
        "change",
        handleDesktopChange
      );

      window.removeEventListener(
        "keydown",
        handleEscape
      );
    };
  }, [menuOpen]);


  /* ========================================
     RENDER
  ======================================== */

  return (
    <header
      className={`
        sticky top-0 z-50 w-full

        border-b border-brand/10

        backdrop-blur-none
        xl:backdrop-blur-xl

        transition-colors duration-150

        xl:transition-[background-color,box-shadow]
        xl:duration-500

        motion-reduce:transition-none

        ${
          scrolled || menuOpen
            ? `
              bg-[#f5f7fa]

              xl:bg-[#f5f7fa]/95

              xl:shadow-[0_5px_30px_rgba(16,44,80,0.04)]
            `
            : `
              bg-[#e8ecf1]

              xl:bg-[#e8ecf1]/65
            `
        }
      `}
    >

      {/* ========================================
          OPTIMIZED PREMIUM SCROLL PROGRESS BAR
      ======================================== */}

      <div
        aria-hidden="true"
        className="
          pointer-events-none

          absolute left-0 top-0 z-[60]

          h-[6px] w-full

          overflow-hidden
        "
      >
        <div
          ref={progressRef}
          style={{
            transform: "scaleX(0)",
          }}
          className="
            relative

            h-full w-full

            origin-left

            bg-linear-to-r
            from-[#102c50]
            via-[#174a8b]
            to-[#60a5fa]

            xl:shadow-[0_0_15px_rgba(37,99,235,0.55)]

            will-change-transform
          "
        >

          {/* PREMIUM LIGHT REFLECTION */}

          <span
            className="
              absolute left-0 right-0 top-0

              h-[1px]

              bg-white/40
            "
          />


          {/* PROGRESS END GLOW */}

          <span
            className="
              absolute right-0 top-0

              h-full w-[8px]

              bg-[#93c5fd]

              xl:shadow-[0_0_12px_3px_rgba(96,165,250,0.65)]
            "
          />
        </div>
      </div>


      {/* ========================================
          NAVBAR CONTAINER
      ======================================== */}

      <div
        className={`
          site-container

          flex items-center justify-between

          gap-2
          sm:gap-4
          2xl:gap-8

          transition-[height]

          duration-150
          xl:duration-500

          motion-reduce:transition-none

          ${
            scrolled
              ? "h-[68px] xl:h-[76px]"
              : "h-[80px] xl:h-[100px]"
          }
        `}
      >

        {/* ========================================
            BRAND LOGO
        ======================================== */}

        <Link
          href="/#anasayfa"
          aria-label="Aras Temizlik Anasayfa"
          onClick={() => setMenuOpen(false)}
          className="
            group inline-flex shrink-0

            flex-col items-start
          "
        >
          <span
            className={`
              font-heading font-extrabold

              leading-[0.82]
              tracking-[-0.085em]

              text-brand

              transition-[font-size,color]

              duration-150
              xl:duration-500

              motion-reduce:transition-none

              group-hover:text-brand-dark

              ${
                scrolled
                  ? "text-[38px] min-[375px]:text-[42px] xl:text-[46px]"
                  : "text-[40px] min-[375px]:text-[46px] xl:text-[54px]"
              }
            `}
          >
            {company.shortName}
          </span>

          <span
            className="
              mt-[8px] pl-[3px]

              text-[9px]
              font-semibold

              leading-none
              tracking-[0.37em]

              text-brand
            "
          >
            TEMİZLİK
          </span>
        </Link>


        {/* ========================================
            DESKTOP NAVIGATION
        ======================================== */}

<nav
  aria-label="Ana navigasyon"
  className="
    hidden min-w-0 flex-1
    items-center justify-center

    gap-3

    xl:flex
    min-[1440px]:gap-5
    2xl:gap-6
  "
>
          {navigation.map((item) => {

            /* ========================================
               SERVICES DROPDOWN
            ======================================== */

            if (
              item.href === "/#hizmetlerimiz"
            ) {
              return (
                <ServicesNav
                  key={item.href}
                />
              );
            }


            /* ========================================
               BEFORE & AFTER DROPDOWN
            ======================================== */

            if (
              item.href === "/#oncesi-sonrasi"
            ) {
              return (
                <WorksNav
                  key={item.href}
                />
              );
            }


            /* ========================================
               STANDARD NAVIGATION LINKS
            ======================================== */

            return (
              <Link
                key={item.href}
                href={item.href}
                className="
                  nav-link

                  whitespace-nowrap

                  text-[13px]
                  font-medium

                  2xl:text-[14px]
                "
              >
                {item.label}
              </Link>
            );
          })}
        </nav>


        {/* ========================================
            DESKTOP ACTIONS
        ======================================== */}

        <div
          className="
            hidden shrink-0 items-center

            gap-4

            xl:flex
            2xl:gap-6
          "
        >

          {/* ========================================
              DESKTOP PHONE BUTTON
          ======================================== */}

          <a
            href={company.phoneHref}
            aria-label={`Aras Temizlik'i ara: ${company.phone}`}
            className="
              group inline-flex shrink-0

              items-center gap-2.5
            "
          >
            <AnimatedPhoneIcon />

            <span
              className="
                whitespace-nowrap

                text-[13px]
                font-semibold

                tracking-[-0.02em]

                text-brand-dark

                transition-colors
                duration-300

                group-hover:text-brand

                2xl:text-[14px]

                motion-reduce:transition-none
              "
            >
              {company.phone}
            </span>
          </a>


          {/* ========================================
              DESKTOP SEPARATOR
          ======================================== */}

          <span
            aria-hidden="true"
            className="
              hidden

              h-8 w-px

              bg-brand/15

              2xl:block
            "
          />


          {/* ========================================
              DESKTOP WHATSAPP BUTTON
          ======================================== */}

          <a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="WhatsApp üzerinden teklif al"
            className="
              premium-button

              group whitespace-nowrap

              rounded-[10px]

              text-[13px]

              2xl:text-[14px]
            "
          >
            <span
              className="
                inline-flex items-center gap-2.5
              "
            >
              <WhatsAppIcon
                size={19}
                className="shrink-0"
              />

              <span>
                Teklif Al
              </span>
            </span>

            <ArrowUpRight
              size={18}
              strokeWidth={1.6}
              aria-hidden="true"
            />
          </a>
        </div>


        {/* ========================================
            MOBILE ACTIONS
        ======================================== */}

        <div
          className="
            flex shrink-0 items-center

            gap-2

            min-[375px]:gap-3

            sm:gap-5

            xl:hidden
          "
        >

          {/* ========================================
              MOBILE PHONE BUTTON & NUMBER
          ======================================== */}

          <a
            href={company.phoneHref}
            aria-label={`Aras Temizlik'i ara: ${company.phone}`}
            className="
              group inline-flex shrink-0

              min-h-11 items-center

              gap-1.5

              min-[375px]:gap-2
            "
          >
            <AnimatedPhoneIcon mobile />

            <span
              className="
                whitespace-nowrap

                text-[11px]

                min-[375px]:text-[12px]
                sm:text-[14px]

                font-semibold

                tracking-[-0.035em]

                text-brand-dark
              "
            >
              {company.phone}
            </span>
          </a>


          {/* ========================================
              MOBILE MENU BUTTON
          ======================================== */}

          <button
            ref={menuButtonRef}
            type="button"
            aria-label={
              menuOpen
                ? "Menüyü kapat"
                : "Menüyü aç"
            }
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            onClick={() =>
              setMenuOpen(
                (previous) => !previous
              )
            }
            className="
              relative flex

              h-11 w-8

              min-[375px]:w-9

              shrink-0

              flex-col items-end
              justify-center

              gap-[7px]

              text-brand
            "
          >

            {/* HAMBURGER LINE ONE */}

            <span
              className={`
                block

                h-[1.5px] w-7

                bg-current

                transition-transform
                duration-200

                motion-reduce:transition-none

                ${
                  menuOpen
                    ? "translate-y-[4.25px] rotate-45"
                    : ""
                }
              `}
            />


            {/* HAMBURGER LINE TWO */}

            <span
              className={`
                block

                h-[1.5px]

                bg-current

                transition-[width,transform]
                duration-200

                motion-reduce:transition-none

                ${
                  menuOpen
                    ? "w-7 -translate-y-[4.25px] -rotate-45"
                    : "w-5"
                }
              `}
            />
          </button>
        </div>
      </div>


      {/* ========================================
          MOBILE NAVIGATION
      ======================================== */}

      <div
        id="mobile-navigation"
        hidden={!menuOpen}
        className="
          absolute left-0 top-full

          w-full

          max-h-[calc(100dvh-80px)]

          overflow-y-auto
          overscroll-contain

          border-b border-brand/15

          bg-[#f5f7fa]

          shadow-[0_10px_20px_rgba(16,44,80,0.06)]

          xl:hidden
        "
      >
        {menuOpen && (
          <div
            className="
              site-container

              mobile-menu-enter

              motion-reduce:animate-none

              pb-8 pt-5
            "
          >

            {/* ========================================
                MOBILE NAVIGATION LINKS
            ======================================== */}

            <nav
              aria-label="Mobil navigasyon"
              className="flex flex-col"
            >
              {navigation.map(
                (item, index) => {

                  /* ========================================
                     MOBILE SERVICES DROPDOWN
                  ======================================== */

                  if (
                    item.href === "/#hizmetlerimiz"
                  ) {
                    return (
                      <MobileServicesNav
                        key={item.href}
                        index={index}
                        onNavigate={() =>
                          setMenuOpen(false)
                        }
                      />
                    );
                  }


                  /* ========================================
                     MOBILE BEFORE & AFTER DROPDOWN
                  ======================================== */

                  if (
                    item.href === "/#oncesi-sonrasi"
                  ) {
                    return (
                      <MobileWorksNav
                        key={item.href}
                        index={index}
                        onNavigate={() =>
                          setMenuOpen(false)
                        }
                      />
                    );
                  }


                  /* ========================================
                     STANDARD MOBILE LINKS
                  ======================================== */

                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() =>
                        setMenuOpen(false)
                      }
                      className="
                        group flex items-center

                        justify-between gap-4

                        border-b border-brand/10

                        py-4

                        text-brand-dark

                        transition-colors
                        duration-200

                        hover:text-brand

                        motion-reduce:transition-none
                      "
                    >
                      <div
                        className="
                          flex min-w-0
                          items-center gap-4
                        "
                      >

                        {/* LINK NUMBER */}

                        <span
                          className="
                            shrink-0

                            text-[10px]
                            font-medium

                            text-muted
                          "
                        >
                          {String(
                            index + 1
                          ).padStart(2, "0")}
                        </span>


                        {/* LINK TITLE */}

                        <span
                          className="
                            font-heading

                            text-[19px]
                            font-medium

                            tracking-[-0.04em]
                          "
                        >
                          {item.label}
                        </span>
                      </div>


                      {/* LINK ARROW */}

                      <ArrowUpRight
                        size={17}
                        strokeWidth={1.5}
                        aria-hidden="true"
                        className="
                          shrink-0

                          transition-transform
                          duration-200

                          motion-safe:group-hover:translate-x-1
                          motion-safe:group-hover:-translate-y-1

                          motion-reduce:transition-none
                        "
                      />
                    </Link>
                  );
                }
              )}
            </nav>


            {/* ========================================
                MOBILE CONTACT
            ======================================== */}

            <div
              className="
                mt-8

                flex flex-col gap-5
              "
            >

              {/* ========================================
                  MOBILE WHATSAPP BUTTON
              ======================================== */}

              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp üzerinden teklif al"
                onClick={() =>
                  setMenuOpen(false)
                }
                className="
                  premium-button

                  group w-full

                  justify-between!

                  rounded-[10px]
                "
              >
                <span
                  className="
                    inline-flex items-center gap-3
                  "
                >
                  <WhatsAppIcon
                    size={21}
                    className="shrink-0"
                  />

                  <span>
                    Hemen Teklif Al
                  </span>
                </span>

                <ArrowUpRight
                  size={19}
                  strokeWidth={1.6}
                  aria-hidden="true"
                />
              </a>


              {/* ========================================
                  COMPANY ADDRESS
              ======================================== */}

              <p
                className="
                  text-[12px]

                  text-muted
                "
              >
                {company.address}
              </p>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
