"use client";

import { useRef } from "react";
import Image from "next/image";
import { ArrowUpRight, Check } from "lucide-react";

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

  useGSAP(
    () => {
      const media = gsap.matchMedia();

      media.add(
        "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
        () => {
          const timeline = gsap.timeline({
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 80%",
              once: true,
            },
            defaults: {
              ease: "power3.out",
            },
          });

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

          timeline.from(
            "[data-about-caption]",
            {
              opacity: 0,
              y: 12,
              duration: 0.7,
            },
            0.8
          );

          timeline.from(
            "[data-about-eyebrow]",
            {
              opacity: 0,
              y: 18,
              duration: 0.7,
            },
            0.25
          );

          timeline.from(
            "[data-about-title-line]",
            {
              yPercent: 110,
              duration: 0.95,
              stagger: 0.12,
            },
            0.35
          );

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

      return () => media.revert();
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      id="hakkimizda"
      aria-labelledby="about-title"
      className={styles.about}
    >
      <div className={`site-container ${styles.container}`}>
        <div className={styles.grid}>
          {/* LEFT SIDE - IMAGE */}
          <div className={styles.visual}>
            <div
              data-about-image-wrapper
              className={styles.imageWrapper}
            >
              <div
                data-about-image
                className={styles.imageInner}
              >
                <Image
                  src={ABOUT_IMAGE}
                  alt="Aras Temizlik profesyonel temizlik ekibi"
                  fill
                  sizes="(max-width: 767px) 100vw, (max-width: 1279px) 46vw, 40vw"
                  quality={90}
                  className={styles.image}
                />
              </div>

              <div
                className={styles.imageOverlay}
                aria-hidden="true"
              />

              <div
                className={styles.cornerDetail}
                aria-hidden="true"
              />
            </div>

            <div
              data-about-caption
              className={styles.imageCaption}
            >
              <div className={styles.captionBrand}>
                <span className={styles.captionDot} />
                <span>Aras Temizlik</span>
              </div>

              <span>Profesyonel ekip · Ankara</span>
            </div>
          </div>

          {/* RIGHT SIDE - CONTENT */}
          <div className={styles.content}>
            <div
              data-about-eyebrow
              className={styles.eyebrow}
            >
              <span className={styles.eyebrowLine} />
              <span>Biz Kimiz?</span>
            </div>

            <h2
              id="about-title"
              className={styles.title}
            >
              <span className={styles.lineMask}>
                <span data-about-title-line>
                  Temizlikten fazlası,
                </span>
              </span>

              <span className={styles.lineMask}>
                <span data-about-title-line>
                  evinize gösterdiğimiz
                </span>
              </span>

              <span className={styles.lineMask}>
                <span
                  data-about-title-line
                  className={styles.titleAccent}
                >
                  özen.
                </span>
              </span>
            </h2>

            <div className={styles.descriptions}>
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

            <ul className={styles.values}>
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

            <a
              data-about-link
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.contactLink}
            >
              <span>Bizimle İletişime Geçin</span>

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