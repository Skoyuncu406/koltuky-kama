
"use client";

import { useRef, useState } from "react";
import Link from "next/link";

import {
  ChevronDown,
  ArrowUpRight,
  ArrowRight,
} from "lucide-react";


/* ========================================
   WORKS NAVIGATION LINKS
======================================== */

const workLinks = [
  {
    label: "Seçtiklerimiz",
    href: "/#oncesi-sonrasi",
  },
  {
    label: "Tüm Çalışmalarımız",
    href: "/calismalarimiz",
  },
];


/* ========================================
   DESKTOP WORKS DROPDOWN
======================================== */

export default function WorksNav() {
  const [open, setOpen] = useState(false);

  const toggleRef = useRef(null);

  return (
    <div
      className="relative shrink-0"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      onBlur={(event) => {
        if (
          !event.currentTarget.contains(
            event.relatedTarget
          )
        ) {
          setOpen(false);
        }
      }}
      onKeyDown={(event) => {
        if (event.key === "Escape" && open) {
          event.preventDefault();

          setOpen(false);

          toggleRef.current?.focus();
        }
      }}
    >

      {/* MAIN NAVIGATION LINK */}

      <div className="flex items-center gap-1">
        <Link
          href="/#oncesi-sonrasi"
          onClick={() => setOpen(false)}
          className="
            nav-link whitespace-nowrap

            text-[13px]
            font-medium

            2xl:text-[14px]
          "
        >
          Öncesi &amp; Sonrası
        </Link>


        {/* DROPDOWN TOGGLE */}

        <button
          ref={toggleRef}
          type="button"
          aria-label={
            open
              ? "Çalışmalar menüsünü kapat"
              : "Çalışmalar menüsünü aç"
          }
          aria-expanded={open}
          aria-controls="desktop-works-dropdown"
          onClick={() =>
            setOpen((previous) => !previous)
          }
          className="
            flex h-8 w-6

            cursor-pointer

            items-center justify-center

            text-brand
          "
        >
          <ChevronDown
            size={14}
            strokeWidth={1.7}
            aria-hidden="true"
            className={`
              transition-transform
              duration-300

              motion-reduce:transition-none

              ${open ? "rotate-180" : ""}
            `}
          />
        </button>
      </div>


      {/* ========================================
          DESKTOP DROPDOWN PANEL
      ======================================== */}

      <div
        id="desktop-works-dropdown"
        aria-hidden={!open}
        inert={!open}
        className={`
          absolute left-1/2 top-full z-[70]

          w-[255px] -translate-x-1/2

          pt-3

          transition-[opacity,visibility,transform]
          duration-300

          motion-reduce:transition-none

          ${
            open
              ? "visible translate-y-0 opacity-100"
              : "invisible pointer-events-none translate-y-2 opacity-0"
          }
        `}
      >
        <div
          className="
            overflow-hidden

            rounded-[10px]

            border border-brand/10

            bg-[#f5f7fa]

            shadow-[0_18px_50px_rgba(16,44,80,0.13)]
          "
        >

          {/* TOP BLUE LINE */}

          <div
            className="
              h-[3px] w-full

              bg-linear-to-r
              from-brand-dark
              to-brand-light
            "
          />


          {/* DROPDOWN TITLE */}

          <div
            className="
              px-5 pb-2 pt-4

              text-[10px]
              font-semibold

              tracking-[0.16em]

              text-brand
            "
          >
            ÖNCESİ &amp; SONRASI
          </div>


          {/* DROPDOWN LINKS */}

          {workLinks.map((item, index) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className={`
                group flex items-center

                justify-between gap-3

                px-5 py-4

                text-[13px]
                font-medium

                transition-colors
                duration-300

                ${
                  index === 0
                    ? `
                      border-b border-brand/10

                      text-brand-dark

                      hover:bg-brand/5
                      hover:text-brand
                    `
                    : `
                      bg-brand/5

                      font-semibold
                      text-brand

                      hover:bg-brand
                      hover:text-white
                    `
                }
              `}
            >
              <span>
                {item.label}
              </span>

              <ArrowUpRight
                size={16}
                strokeWidth={1.6}
                aria-hidden="true"
                className="
                  shrink-0

                  transition-transform
                  duration-300

                  group-hover:translate-x-0.5
                  group-hover:-translate-y-0.5

                  motion-reduce:transform-none
                "
              />
            </Link>
          ))}

        </div>
      </div>
    </div>
  );
}


/* ========================================
   MOBILE WORKS DROPDOWN
   CLEAN & UNNUMBERED
======================================== */

export function MobileWorksNav({
  onNavigate,
}) {
  const [open, setOpen] = useState(false);


  /* CLOSE MOBILE NAVIGATION */

  const handleNavigate = () => {
    setOpen(false);

    onNavigate?.();
  };


  return (
    <div className="border-b border-brand/10">

      {/* ========================================
          MOBILE MAIN NAVIGATION
      ======================================== */}

      <div className="flex items-center justify-between gap-3">

        {/* MOBILE MAIN LINK */}

        <Link
          href="/#oncesi-sonrasi"
          onClick={handleNavigate}
          className="
            flex min-w-0 flex-1

            items-center

            py-4

            text-brand-dark
          "
        >
          <span
            className="
              min-w-0

              font-heading

              text-[19px]
              font-medium

              tracking-[-0.04em]
            "
          >
            Öncesi &amp; Sonrası
          </span>
        </Link>


        {/* MOBILE DROPDOWN TOGGLE */}

        <button
          type="button"
          aria-label={
            open
              ? "Çalışmalar menüsünü kapat"
              : "Çalışmalar menüsünü aç"
          }
          aria-expanded={open}
          aria-controls="mobile-works-dropdown"
          onClick={() =>
            setOpen((previous) => !previous)
          }
          className="
            flex h-11 w-11 shrink-0

            items-center justify-center

            text-brand
          "
        >
          <ChevronDown
            size={20}
            strokeWidth={1.6}
            aria-hidden="true"
            className={`
              transition-transform
              duration-300

              motion-reduce:transition-none

              ${open ? "rotate-180" : ""}
            `}
          />
        </button>
      </div>


      {/* ========================================
          MOBILE EXPANDED MENU
      ======================================== */}

      <div
        id="mobile-works-dropdown"
        aria-hidden={!open}
        inert={!open}
        className={`
          grid overflow-hidden

          transition-[grid-template-rows,opacity]

          duration-400 ease-out

          motion-reduce:transition-none

          ${
            open
              ? "grid-rows-[1fr] opacity-100"
              : "grid-rows-[0fr] opacity-0"
          }
        `}
      >
        <div className="min-h-0 overflow-hidden">

          <div
            className="
              mb-4 ml-5

              border-l border-brand/20

              pl-4
            "
          >

            {/* MOBILE WORKS LINKS */}

            {workLinks.map((item, index) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={handleNavigate}
                className={`
                  flex items-center

                  justify-between gap-3

                  py-3

                  text-[12px]
                  leading-relaxed

                  transition-colors
                  duration-300

                  ${
                    index === 0
                      ? `
                        border-b border-brand/10

                        text-brand-dark

                        hover:text-brand
                      `
                      : `
                        font-semibold

                        text-brand
                      `
                  }
                `}
              >
                <span>
                  {item.label}
                </span>

                {index === 0 ? (
                  <ArrowUpRight
                    size={15}
                    strokeWidth={1.6}
                    aria-hidden="true"
                    className="
                      shrink-0
                      text-brand
                    "
                  />
                ) : (
                  <ArrowRight
                    size={16}
                    strokeWidth={1.6}
                    aria-hidden="true"
                    className="
                      shrink-0
                      text-brand
                    "
                  />
                )}
              </Link>
            ))}

          </div>
        </div>
      </div>

    </div>
  );
}
