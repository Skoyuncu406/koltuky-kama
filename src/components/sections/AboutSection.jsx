
"use client";

import { useRef } from "react";
import Image from "next/image";

import {
  ArrowUpRight,
  Check,
} from "lucide-react";

import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import { whatsappLink } from "@/data/company";

import styles from "./AboutSection.module.css";

gsap.registerPlugin(useGSAP, ScrollTrigger);


/* ========================================
   ABOUT IMAGE
======================================== */

const ABOUT_IMAGE = "/images/about-cleaning.webp";


/* ========================================
   ABOUT VALUES
======================================== */

const values = [
  "Profesyonel hizmet anlayışı",
  "Özenli ve güvenilir yaklaşım",
  "Yaşam alanlarında ferahlık ve hijyen",
];


/* ========================================
   ABOUT SECTION
======================================== */

export default function AboutSection() {
  const sectionRef = useRef(null);


  /* ========================================
     RESPONSIVE GSAP ANIMATIONS
  ======================================== */

  useGSAP(
    () => {
      const section = sectionRef.current;

      if (!section) return;

      const media = gsap.matchMedia(section);


      /* ========================================
         DESKTOP ANIMATIONS
         ORIGINAL PREMIUM EFFECTS
      ======================================== */

      media.add(
        "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",

        () => {
          const timeline = gsap.timeline({
            scrollTrigger: {
              trigger: section,

              start: "top 80%",

              once: true,
            },

            defaults: {
              ease: "power3.out",
            },
          });


          /* ========================================
             DESKTOP IMAGE REVEAL
          ======================================== */

          timeline.fromTo(
            "[data-about-image-wrapper]",

            {
              clipPath: "inset(0% 100% 0% 0%)",
            },

            {
              clipPath: "inset(0% 0% 0% 0%)",

              duration: 1.3,
            },

            0
          );


          /* ========================================
             DESKTOP IMAGE SCALE
          ======================================== */

          timeline.fromTo(
            "[data-about-image]",

            {
              scale: 1.08,
            },

            {
              scale: 1,

              duration: 1.8,
            },

            0
          );


          /* ========================================
             DESKTOP IMAGE CAPTION
          ======================================== */

          timeline.from(
            "[data-about-caption]",

            {
              opacity: 0,

              y: 12,

              duration: 0.7,
            },

            0.8
          );


          /* ========================================
             DESKTOP EYEBROW
          ======================================== */

          timeline.from(
            "[data-about-eyebrow]",

            {
              opacity: 0,

              y: 18,

              duration: 0.7,
            },

            0.25
          );


          /* ========================================
             DESKTOP TITLE REVEAL
          ======================================== */

          timeline.from(
            "[data-about-title-line]",

            {
              yPercent: 110,

              duration: 0.95,

              stagger: 0.12,
            },

            0.35
          );


          /* ========================================
             DESKTOP DESCRIPTION
          ======================================== */

          timeline.from(
            "[data-about-description]",

            {
              opacity: 0,

              y: 20,

              duration: 0.85,

              stagger: 0.12,
            },

            0.75
          );


          /* ========================================
             DESKTOP VALUES
          ======================================== */

          timeline.from(
            "[data-about-value]",

            {
              opacity: 0,

              x: -15,

              duration: 0.65,

              stagger: 0.1,
            },

            0.95
          );


          /* ========================================
             DESKTOP CONTACT LINK
          ======================================== */

          timeline.from(
            "[data-about-link]",

            {
              opacity: 0,

              y: 15,

              duration: 0.7,
            },

            1.2
          );
        }
      );


      /* ========================================
         MOBILE & TABLET ANIMATIONS
         LIGHTWEIGHT PREMIUM EFFECTS
      ======================================== */

      media.add(
        "(max-width: 1023px) and (prefers-reduced-motion: no-preference)",

        () => {

          /* ========================================
             MOBILE ELEMENTS
          ======================================== */

          const imageWrapper = section.querySelector(
            "[data-about-image-wrapper]"
          );

          const content = section.querySelector(
            "[data-about-content]"
          );

          const descriptions = section.querySelector(
            "[data-about-descriptions]"
          );

          const valuesList = section.querySelector(
            "[data-about-values]"
          );


          /* ========================================
             MOBILE TIMELINE FACTORY
          ======================================== */

          const createTimeline = (trigger) => {
            if (!trigger) return null;


            /*
              Sayfa yenilendiğinde zaten ekranda
              bulunan içerikleri yeniden gizleme.

              Böylece ilk görünümde oluşabilecek
              görünüp kaybolma efekti önlenir.
            */

            const rect = trigger.getBoundingClientRect();

            if (rect.top < window.innerHeight) {
              return null;
            }


            /*
              Her alan kendi görünürlüğüne göre
              yalnızca bir kez animasyon alır.
            */

            return gsap.timeline({
              scrollTrigger: {
                trigger,

                start: "top 90%",

                once: true,
              },

              defaults: {
                ease: "power3.out",

                immediateRender: true,
              },
            });
          };


          /* ========================================
             MOBILE IMAGE ANIMATION
          ======================================== */

          const imageTimeline = createTimeline(
            imageWrapper
          );

          if (imageTimeline) {
            imageTimeline

              .from(
                "[data-about-image-wrapper]",

                {
                  opacity: 0,

                  y: 22,

                  duration: 0.7,

                  clearProps: "opacity,transform",
                },

                0
              )

              .from(
                "[data-about-image]",

                {
                  scale: 1.045,

                  duration: 0.85,

                  clearProps: "transform",
                },

                0
              )

              .from(
                "[data-about-caption]",

                {
                  opacity: 0,

                  y: 10,

                  duration: 0.5,

                  clearProps: "opacity,transform",
                },

                0.2
              );
          }


          /* ========================================
             MOBILE TITLE ANIMATION
          ======================================== */

          const titleTimeline = createTimeline(
            content
          );

          if (titleTimeline) {
            titleTimeline

              .from(
                "[data-about-eyebrow]",

                {
                  opacity: 0,

                  y: 16,

                  duration: 0.5,

                  clearProps: "opacity,transform",
                },

                0
              )

              .from(
                "[data-about-title-line]",

                {
                  yPercent: 110,

                  duration: 0.8,

                  stagger: 0.11,

                  clearProps: "transform",
                },

                0.1
              );
          }


          /* ========================================
             MOBILE DESCRIPTION ANIMATION
          ======================================== */

          const descriptionTimeline = createTimeline(
            descriptions
          );

          if (descriptionTimeline) {
            descriptionTimeline.from(
              "[data-about-description]",

              {
                opacity: 0,

                y: 20,

                duration: 0.65,

                stagger: 0.1,

                clearProps: "opacity,transform",
              },

              0
            );
          }


          /* ========================================
             MOBILE VALUES & CONTACT ANIMATION
          ======================================== */

          const valuesTimeline = createTimeline(
            valuesList
          );

          if (valuesTimeline) {
            valuesTimeline

              .from(
                "[data-about-value]",

                {
                  opacity: 0,

                  y: 15,

                  duration: 0.5,

                  stagger: 0.09,

                  clearProps: "opacity,transform",
                },

                0
              )

              .from(
                "[data-about-link]",

                {
                  opacity: 0,

                  y: 16,

                  duration: 0.55,

                  clearProps: "opacity,transform",
                },

                0.3
              );
          }
        }
      );


      /* ========================================
         CLEANUP
      ======================================== */

      return () => {
        media.revert();
      };
    },

    {
      scope: sectionRef,
    }
  );


  /* ========================================
     ABOUT SECTION RENDER
  ======================================== */

  return (
    <section
      ref={sectionRef}
      id="hakkimizda"
      aria-labelledby="about-title"
      className={styles.about}
    >

      <div
        className={`
          site-container
          ${styles.container}
        `}
      >

        <div className={styles.grid}>

          {/* ========================================
              LEFT SIDE - IMAGE
          ======================================== */}

          <div className={styles.visual}>

            <div
              data-about-image-wrapper
              className={styles.imageWrapper}
            >

              {/* ABOUT IMAGE */}

              <div
                data-about-image
                className={styles.imageInner}
              >
                <Image
                  src={ABOUT_IMAGE}
                  alt="Aras Temizlik profesyonel temizlik ekibi"
                  fill
                  sizes="
                    (max-width: 767px) 100vw,
                    (max-width: 1279px) 46vw,
                    40vw
                  "
                  quality={90}
                  className={styles.image}
                />
              </div>


              {/* IMAGE OVERLAY */}

              <div
                className={styles.imageOverlay}
                aria-hidden="true"
              />


              {/* CORNER DETAIL */}

              <div
                className={styles.cornerDetail}
                aria-hidden="true"
              />
            </div>


            {/* ========================================
                IMAGE CAPTION
            ======================================== */}

            <div
              data-about-caption
              className={styles.imageCaption}
            >
              <div className={styles.captionBrand}>
                <span className={styles.captionDot} />

                <span>Aras Temizlik</span>
              </div>

              <span>
                Profesyonel ekip · Ankara
              </span>
            </div>

          </div>


          {/* ========================================
              RIGHT SIDE - CONTENT
          ======================================== */}

          <div
            data-about-content
            className={styles.content}
          >

            {/* ========================================
                EYEBROW
            ======================================== */}

            <div
              data-about-eyebrow
              className={styles.eyebrow}
            >
              <span className={styles.eyebrowLine} />

              <span>Biz Kimiz?</span>
            </div>


            {/* ========================================
                MAIN TITLE
            ======================================== */}

            <h2
              id="about-title"
              className={styles.title}
            >

              {/* TITLE LINE 01 */}

              <span className={styles.lineMask}>
                <span data-about-title-line>
                  Temizlikten fazlası,
                </span>
              </span>


              {/* TITLE LINE 02 */}

              <span className={styles.lineMask}>
                <span data-about-title-line>
                  evinize gösterdiğimiz
                </span>
              </span>


              {/* TITLE LINE 03 */}

              <span className={styles.lineMask}>
                <span
                  data-about-title-line
                  className={styles.titleAccent}
                >
                  özen.
                </span>
              </span>
            </h2>


            {/* ========================================
                DESCRIPTIONS
            ======================================== */}

            <div
              data-about-descriptions
              className={styles.descriptions}
            >
              <p data-about-description>
                Aras Temizlik olarak yaşam alanlarınıza
                yalnızca temizlik hizmeti değil, aynı zamanda
                düzen, ferahlık ve güven duygusu kazandırmayı
                önemsiyoruz.
              </p>

              <p data-about-description>
                Profesyonel yaklaşımımız, detaylara verdiğimiz
                önem ve özenli çalışma anlayışımız sayesinde
                her hizmette aynı kalite standardını sunmayı
                hedefliyoruz.
              </p>
            </div>


            {/* ========================================
                ABOUT VALUES
            ======================================== */}

            <ul
              data-about-values
              className={styles.values}
            >
              {values.map((value) => (
                <li
                  key={value}
                  data-about-value
                  className={styles.value}
                >
                  <Check
                    size={18}
                    strokeWidth={1.7}
                    aria-hidden="true"
                  />

                  <span>{value}</span>
                </li>
              ))}
            </ul>


            {/* ========================================
                CONTACT LINK
            ======================================== */}

            <a
              data-about-link
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.contactLink}
            >
              <span>
                Bizimle İletişime Geçin
              </span>

              <span className={styles.linkIcon}>
                <ArrowUpRight
                  size={19}
                  strokeWidth={1.6}
                  aria-hidden="true"
                />
              </span>
            </a>

          </div>

        </div>

      </div>

    </section>
  );
}
