
"use client";

import { useRef, useState } from "react";
import Link from "next/link";

import {
  ChevronDown,
  ArrowUpRight,
  ArrowRight,
} from "lucide-react";

import {
  services,
  getServiceHref,
} from "@/data/services";


/* ========================================
   DESKTOP SERVICES DROPDOWN
======================================== */

export default function ServicesNav() {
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
        if (event.key === "Escape") {
          event.preventDefault();

          setOpen(false);

          toggleRef.current?.focus();
        }
      }}
    >

      {/* MAIN NAVIGATION LINK */}

      <div className="flex items-center gap-1">
        <Link
          href="/#hizmetlerimiz"
          onClick={() => setOpen(false)}
          className="
            nav-link whitespace-nowrap

            text-[13px]
            font-medium

            2xl:text-[14px]
          "
        >
          Hizmetlerimiz
        </Link>


        {/* DROPDOWN TOGGLE */}

        <button
          ref={toggleRef}
          type="button"
          aria-label={
            open
              ? "Hizmetler menüsünü kapat"
              : "Hizmetler menüsünü aç"
          }
          aria-expanded={open}
          aria-controls="desktop-services-dropdown"
          onClick={() =>
            setOpen((previous) => !previous)
          }
          className="
            flex h-8 w-6

            items-center justify-center

            text-brand
          "
        >
          <ChevronDown
            size={14}
            strokeWidth={1.7}
            className={`
              transition-transform
              duration-300

              ${open ? "rotate-180" : ""}
            `}
          />
        </button>
      </div>


      {/* ========================================
          DROPDOWN PANEL
      ======================================== */}

      <div
        id="desktop-services-dropdown"
        aria-hidden={!open}
        inert={!open}
        className={`
          absolute left-1/2 top-full z-[70]

          w-[330px] -translate-x-1/2

          pt-3

          transition-[opacity,visibility,transform]
          duration-250

          ${
            open
              ? "visible translate-y-0 opacity-100"
              : "invisible translate-y-2 opacity-0"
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

          {/* TOP BLUE DETAIL */}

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

              tracking-[0.18em]

              text-brand
            "
          >
            TEMİZLİK HİZMETLERİMİZ
          </div>


          {/* ========================================
              SERVICE LINKS
          ======================================== */}

          <div
            className="
              max-h-[calc(100dvh-210px)]

              overflow-y-auto

              px-3 pb-2
            "
          >
            {services.map((service) => (
              <a
                key={service.id}
                href={getServiceHref(service.slug)}
                onClick={() => setOpen(false)}
                className="
                  group flex items-center

                  justify-between gap-3

                  border-b border-brand/8

                  px-3 py-3

                  text-[12px]
                  font-medium

                  leading-relaxed

                  text-brand-dark

                  transition-colors
                  duration-300

                  hover:bg-brand/5
                  hover:text-brand
                "
              >
                <span>
                  {service.title}
                </span>

                <ArrowUpRight
                  size={15}
                  strokeWidth={1.5}
                  aria-hidden="true"
                  className="
                    shrink-0

                    text-brand

                    transition-transform
                    duration-300

                    group-hover:translate-x-0.5
                    group-hover:-translate-y-0.5
                  "
                />
              </a>
            ))}
          </div>


          {/* ========================================
              ALL SERVICES
          ======================================== */}

          <Link
            href="/hizmetler"
            onClick={() => setOpen(false)}
            className="
              group flex items-center

              justify-between gap-3

              bg-brand/5

              px-6 py-4

              text-[13px]
              font-semibold

              text-brand

              transition-colors
              duration-300

              hover:bg-brand
              hover:text-white
            "
          >
            <span>
              Tüm Hizmetleri Gör
            </span>

            <ArrowRight
              size={17}
              strokeWidth={1.6}
              aria-hidden="true"
              className="
                transition-transform
                duration-300

                group-hover:translate-x-1
              "
            />
          </Link>

        </div>
      </div>
    </div>
  );
}


/* ========================================
   MOBILE SERVICES DROPDOWN
   CLEAN & UNNUMBERED
======================================== */

export function MobileServicesNav({
  onNavigate,
}) {
  const [open, setOpen] = useState(false);

  return (
    <div className="border-b border-brand/10">

      {/* ========================================
          MOBILE MAIN NAVIGATION
      ======================================== */}

      <div className="flex items-center justify-between gap-3">

        {/* MAIN MOBILE LINK */}

        <Link
          href="/#hizmetlerimiz"
          onClick={onNavigate}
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
            Hizmetlerimiz
          </span>
        </Link>


        {/* MOBILE DROPDOWN BUTTON */}

        <button
          type="button"
          aria-label={
            open
              ? "Hizmetleri gizle"
              : "Hizmetleri göster"
          }
          aria-expanded={open}
          aria-controls="mobile-services-dropdown"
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
            className={`
              transition-transform
              duration-300

              ${open ? "rotate-180" : ""}
            `}
          />
        </button>
      </div>


      {/* ========================================
          MOBILE EXPANDED CONTENT
      ======================================== */}

      <div
        id="mobile-services-dropdown"
        inert={!open}
        aria-hidden={!open}
        className={`
          grid overflow-hidden

          transition-[grid-template-rows,opacity]

          duration-400 ease-out

          ${
            open
              ? "grid-rows-[1fr] opacity-100"
              : "grid-rows-[0fr] opacity-0"
          }
        `}
      >
        <div className="min-h-0">

          <div
            className="
              mb-4 ml-5

              border-l border-brand/20

              pl-4
            "
          >

            {/* MOBILE SERVICE LINKS */}

            {services.map((service) => (
              <a
                key={service.id}
                href={getServiceHref(service.slug)}
                onClick={onNavigate}
                className="
                  flex items-center

                  justify-between gap-3

                  border-b border-brand/8

                  py-3

                  text-[12px]

                  leading-relaxed

                  text-brand-dark

                  transition-colors
                  duration-300

                  hover:text-brand
                "
              >
                <span>
                  {service.title}
                </span>

                <ArrowUpRight
                  size={14}
                  strokeWidth={1.5}
                  aria-hidden="true"
                  className="shrink-0 text-brand"
                />
              </a>
            ))}


            {/* ALL SERVICES LINK */}

            <Link
              href="/hizmetler"
              onClick={onNavigate}
              className="
                flex items-center

                justify-between gap-3

                pt-4

                text-[12px]
                font-semibold

                text-brand
              "
            >
              <span>
                Tüm Hizmetleri Gör
              </span>

              <ArrowRight
                size={16}
                strokeWidth={1.6}
              />
            </Link>

          </div>
        </div>
      </div>

    </div>
  );
}
