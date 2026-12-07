
"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";

import {
  ArrowUpRight,
  ArrowDown,
  Phone,
} from "lucide-react";

import gsap from "gsap";
import { useGSAP } from "@gsap/react";

import {
  company,
  whatsappLink,
} from "@/data/company";

import styles from "./HeroSection.module.css";

gsap.registerPlugin(useGSAP);


/* ========================================
   WHATSAPP ICON
======================================== */

function WhatsAppIcon({ size = 21 }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.074-.297-.149-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.298-.018-.458.13-.606.134-.133.297-.347.446-.52.149-.174.198-.298.298-.496.099-.199.049-.372-.025-.521-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.075-.792.372-.272.298-1.04 1.016-1.04 2.479s1.065 2.876 1.213 3.074c.149.199 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />

      <path d="M11.999 0C5.372 0 0 5.373 0 12c0 2.12.552 4.19 1.602 6.016L0 24l6.15-1.61A11.95 11.95 0 0 0 12 24c6.627 0 12-5.373 12-12S18.626 0 11.999 0zM12 21.9a9.84 9.84 0 0 1-5.026-1.373l-.36-.214-3.65.956.975-3.557-.235-.376A9.85 9.85 0 0 1 2.1 12c0-5.459 4.441-9.9 9.9-9.9s9.9 4.441 9.9 9.9-4.441 9.9-9.9 9.9z" />
    </svg>
  );
}


/* ========================================
   DESKTOP STEAM CONFIGURATION
======================================== */

const desktopSteamPaths = [
  {
    className: styles.steamOne,

    path: `
      M 0 0
      C -35 -45, 30 -75, -10 -120
      C -50 -170, -30 -210, -65 -290
    `,

    width: 65,
  },

  {
    className: styles.steamTwo,

    path: `
      M 0 0
      C 40 -45, -25 -95, 20 -135
      C 65 -185, 15 -230, 45 -300
    `,

    width: 80,
  },

  {
    className: styles.steamThree,

    path: `
      M -15 0
      C -60 -65, 20 -110, -40 -155
      C -90 -205, -40 -250, -95 -295
    `,

    width: 55,
  },

  {
    className: styles.steamFour,

    path: `
      M 20 0
      C -10 -50, 65 -80, 30 -140
      C -10 -190, 65 -245, 15 -300
    `,

    width: 90,
  },
];


/* ========================================
   RESPONSIVE STEAM EFFECT
======================================== */

function SteamEffect() {
  return (
    <div
      className={styles.steamContainer}
      aria-hidden="true"
    >

      {/* ========================================
          DESKTOP REALISTIC SVG STEAM
      ======================================== */}

      <svg
        className={styles.steamSvg}
        viewBox="0 0 1672 941"
        preserveAspectRatio="xMaxYMid slice"
        xmlns="http://www.w3.org/2000/svg"
        focusable="false"
      >
        <defs>

          {/* STEAM GRADIENT */}

          <linearGradient
            id="arasSteamGradient"
            x1="0"
            y1="0"
            x2="0"
            y2="-340"
            gradientUnits="userSpaceOnUse"
          >
            <stop
              offset="0%"
              stopColor="#ffffff"
              stopOpacity="0.35"
            />

            <stop
              offset="20%"
              stopColor="#ffffff"
              stopOpacity="1"
            />

            <stop
              offset="45%"
              stopColor="#ffffff"
              stopOpacity="0.85"
            />

            <stop
              offset="75%"
              stopColor="#ffffff"
              stopOpacity="0.45"
            />

            <stop
              offset="100%"
              stopColor="#ffffff"
              stopOpacity="0"
            />
          </linearGradient>


          {/* DESKTOP STEAM TEXTURE */}

          <filter
            id="arasSteamFilter"
            x="-100%"
            y="-100%"
            width="300%"
            height="300%"
            colorInterpolationFilters="sRGB"
          >
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.009 0.018"
              numOctaves="3"
              seed="8"
              result="noise"
            />

            <feDisplacementMap
              in="SourceGraphic"
              in2="noise"
              scale="65"
              xChannelSelector="R"
              yChannelSelector="G"
            />

            <feGaussianBlur
              stdDeviation="5"
            />
          </filter>
        </defs>


        {/* DESKTOP STEAM LAYERS */}

        <g transform="translate(1290 655)">
          {desktopSteamPaths.map(
            (item, index) => (
              <g
                key={index}
                className={`
                  ${styles.steamLayer}
                  ${item.className}
                `}
              >
                <path
                  d={item.path}
                  fill="none"
                  stroke="url(#arasSteamGradient)"
                  strokeWidth={item.width}
                  strokeLinecap="round"
                  filter="url(#arasSteamFilter)"
                />
              </g>
            )
          )}
        </g>
      </svg>


      {/* ========================================
          MOBILE LIGHTWEIGHT HTML STEAM
      ======================================== */}

      <div className={styles.mobileSteam}>
        <div className={styles.steamSource}>

          {/* MOBILE STEAM LAYER ONE */}

          <span
            className={`
              ${styles.mobileSteamLayer}
              ${styles.mobileSteamOne}
            `}
          />


          {/* MOBILE STEAM LAYER TWO */}

          <span
            className={`
              ${styles.mobileSteamLayer}
              ${styles.mobileSteamTwo}
            `}
          />

        </div>
      </div>
    </div>
  );
}


/* ========================================
   HERO SECTION
======================================== */

export default function HeroSection() {
  const heroRef = useRef(null);


  /* ========================================
     RESPONSIVE HERO HEIGHT CONTROL
  ======================================== */

  useEffect(() => {
    const hero = heroRef.current;

    if (!hero) return;

    const navbar = document.querySelector("header");

    let frameId = null;

    let previousOffset = -1;


    /* ========================================
       CALCULATE AVAILABLE HERO HEIGHT
    ======================================== */

    const updateHeroHeight = () => {
      frameId = null;

      /*
        Hero bölümünün belge başlangıcına olan
        gerçek uzaklığını hesaplıyoruz.

        Bu değer mevcut Navbar yüksekliğini
        ve varsa üst taraftaki boşlukları içerir.
      */

      const heroTop =
        hero.getBoundingClientRect().top +
        window.scrollY;

      const offset = Math.max(
        0,
        Math.floor(heroTop)
      );


      /*
        Yalnızca ölçü değiştiğinde
        CSS değişkenini güncelliyoruz.
      */

      if (offset !== previousOffset) {
        previousOffset = offset;

        hero.style.setProperty(
          "--hero-top-offset",
          `${offset}px`
        );
      }
    };


    /* ========================================
       SCHEDULE HEIGHT UPDATE
    ======================================== */

    const scheduleUpdate = () => {
      if (frameId !== null) return;

      frameId = window.requestAnimationFrame(
        updateHeroHeight
      );
    };


    /* INITIAL HEIGHT CALCULATION */

    updateHeroHeight();


    /* NAVBAR RESIZE OBSERVER */

    const resizeObserver =
      typeof ResizeObserver !== "undefined"
        ? new ResizeObserver(scheduleUpdate)
        : null;

    if (navbar) {
      resizeObserver?.observe(navbar);
    }


    /* WINDOW RESIZE */

    window.addEventListener(
      "resize",
      scheduleUpdate,
      { passive: true }
    );


    /* BROWSER LOAD */

    window.addEventListener(
      "load",
      scheduleUpdate
    );


    /* ========================================
       CLEANUP
    ======================================== */

    return () => {
      resizeObserver?.disconnect();

      window.removeEventListener(
        "resize",
        scheduleUpdate
      );

      window.removeEventListener(
        "load",
        scheduleUpdate
      );

      if (frameId !== null) {
        window.cancelAnimationFrame(frameId);
      }

      hero.style.removeProperty(
        "--hero-top-offset"
      );
    };
  }, []);


  /* ========================================
     STEAM PERFORMANCE CONTROL
  ======================================== */

  useEffect(() => {
    const hero = heroRef.current;

    if (!hero) return;


    /*
      IntersectionObserver ilk sonucunu
      beklemeden mevcut görünürlüğü kontrol et.
    */

    const rect = hero.getBoundingClientRect();

    let isVisible =
      rect.bottom > 0 &&
      rect.top < window.innerHeight;


    /* ========================================
       UPDATE STEAM ANIMATION STATE
    ======================================== */

    const updateAnimation = () => {
      const shouldAnimate =
        isVisible &&
        document.visibilityState === "visible";

      const nextState = shouldAnimate
        ? "true"
        : "false";

      if (
        hero.dataset.steamActive !== nextState
      ) {
        hero.dataset.steamActive = nextState;
      }
    };


    /* INITIAL ANIMATION STATE */

    updateAnimation();


    /* ========================================
       INTERSECTION OBSERVER
    ======================================== */

    let observer = null;

    if ("IntersectionObserver" in window) {
      observer = new IntersectionObserver(
        ([entry]) => {
          isVisible = entry.isIntersecting;

          updateAnimation();
        },

        {
          threshold: 0,
        }
      );

      observer.observe(hero);
    }


    /* ========================================
       BROWSER TAB VISIBILITY
    ======================================== */

    document.addEventListener(
      "visibilitychange",
      updateAnimation
    );


    /* ========================================
       CLEANUP
    ======================================== */

    return () => {
      observer?.disconnect();

      document.removeEventListener(
        "visibilitychange",
        updateAnimation
      );

      hero.dataset.steamActive = "false";
    };
  }, []);


  /* ========================================
     RESPONSIVE GSAP INTRO ANIMATION
  ======================================== */

  useGSAP(
    () => {
      const media = gsap.matchMedia();


      /* ========================================
         DESKTOP INTRO ANIMATION
      ======================================== */

      media.add(
        "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",

        () => {
          const timeline = gsap.timeline({
            defaults: {
              ease: "power3.out",
            },
          });

          timeline

            .from(
              "[data-hero-eyebrow]",
              {
                opacity: 0,
                y: 20,
                duration: 0.7,
              },
              0.1
            )

            .from(
              "[data-hero-line]",
              {
                yPercent: 110,
                duration: 1.1,
                stagger: 0.13,
              },
              0.2
            )

            .from(
              "[data-hero-description]",
              {
                opacity: 0,
                y: 22,
                duration: 0.85,
              },
              0.65
            )

            .from(
              "[data-hero-button]",
              {
                opacity: 0,
                y: 18,
                duration: 0.75,
                stagger: 0.12,
              },
              0.85
            )

            .from(
              "[data-hero-bottom]",
              {
                opacity: 0,
                y: 12,
                duration: 0.65,
              },
              1.15
            );
        }
      );


      /* ========================================
         LIGHTWEIGHT MOBILE INTRO
      ======================================== */

      media.add(
        "(max-width: 1023px) and (prefers-reduced-motion: no-preference)",

        () => {
          gsap.from(
            [
              "[data-hero-eyebrow]",
              "[data-hero-description]",
              "[data-hero-button]",
              "[data-hero-bottom]",
            ],

            {
              y: 8,

              duration: 0.4,

              stagger: 0.04,

              ease: "power2.out",

              clearProps: "transform",
            }
          );
        }
      );

      return () => media.revert();
    },

    {
      scope: heroRef,
    }
  );


  /* ========================================
     HERO RENDER
  ======================================== */

  return (
    <section
      ref={heroRef}
      id="anasayfa"
      data-steam-active="false"
      className={styles.hero}
    >

      {/* ========================================
          BACKGROUND IMAGE
      ======================================== */}

      <div className={styles.background}>
        <Image
          src="/images/hero-bg.webp"
          alt="Profesyonel ekipman ile gerçekleştirilen koltuk temizliği"
          fill
          sizes="100vw"
          loading="eager"
          fetchPriority="high"
          quality={85}
          className={styles.backgroundImage}
        />
      </div>


      {/* ========================================
          RESPONSIVE STEAM EFFECT
      ======================================== */}

      <SteamEffect />


      {/* ========================================
          BACKGROUND OVERLAY
      ======================================== */}

      <div
        className={styles.overlay}
        aria-hidden="true"
      />


      {/* ========================================
          HERO CONTENT
      ======================================== */}

      <div
        className={`
          site-container
          ${styles.container}
        `}
      >
        <div className={styles.content}>

          {/* EYEBROW */}

          <div
            data-hero-eyebrow
            className={styles.eyebrow}
          >
            <span
              className={styles.eyebrowLine}
            />

            <span>
              Ankara · Profesyonel Koltuk Temizliği
            </span>
          </div>


          {/* MAIN TITLE */}

          <h1 className={styles.title}>
            <span className={styles.lineMask}>
              <span data-hero-line>
                Koltuklarınıza hak
              </span>
            </span>

            <span className={styles.lineMask}>
              <span data-hero-line>
                ettiği ferahlığı
              </span>
            </span>

            <span className={styles.lineMask}>
              <span
                data-hero-line
                className={styles.titleAccent}
              >
                getiriyoruz.
              </span>
            </span>
          </h1>


          {/* DESCRIPTION */}

          <p
            data-hero-description
            className={styles.description}
          >
            Yaşam alanlarınıza hak ettiği özeni
            gösteriyoruz. Aras Temizlik ile
            koltuklarınızda temizliği, ferahlığı
            ve konforu yeniden keşfedin.
          </p>


          {/* ========================================
              CTA BUTTONS
          ======================================== */}

          <div className={styles.actions}>

            {/* WHATSAPP */}

            <a
              data-hero-button
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className={`
                premium-button
                ${styles.primaryButton}
              `}
            >
              <WhatsAppIcon size={21} />

              <span>Hemen Teklif Al</span>

              <ArrowUpRight
                size={19}
                strokeWidth={1.6}
                aria-hidden="true"
              />
            </a>


            {/* PHONE */}

            <a
              data-hero-button
              href={company.phoneHref}
              className={styles.secondaryButton}
            >
              <Phone
                size={19}
                strokeWidth={1.7}
                aria-hidden="true"
              />

              <span>Bizi Arayın</span>
            </a>
          </div>
        </div>


        {/* ========================================
            HERO BOTTOM
        ======================================== */}

        <div
          data-hero-bottom
          className={styles.bottom}
        >
          <div className={styles.bottomBrand}>
            <span className={styles.bottomDot} />

            <span>Aras Temizlik</span>

            <span
              className={styles.bottomDivider}
            />

            <span>Ankara, Türkiye</span>
          </div>

          <a
            href="/#hakkimizda"
            className={styles.scrollButton}
            aria-label="Hakkımızda bölümüne ilerle"
          >
            <span>Keşfet</span>

            <ArrowDown
              size={17}
              strokeWidth={1.6}
              aria-hidden="true"
            />
          </a>
        </div>
      </div>
    </section>
  );
}
