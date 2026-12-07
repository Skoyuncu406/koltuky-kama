
"use client";

import { useState } from "react";
import Image from "next/image";

import {
  ChevronLeft,
  ChevronRight,
  ImageIcon,
} from "lucide-react";

import styles from "./BeforeAfterSlider.module.css";

/* ========================================
   COMPARISON IMAGE
======================================== */

function ComparisonImage({ src, title, type }) {
  const isBefore = type === "before";

  return (
    <div
      className={`
        ${styles.imageLayer}
        ${
          isBefore
            ? styles.beforePlaceholder
            : styles.afterPlaceholder
        }
      `}
    >
      {src ? (
        <Image
          src={src}
          alt={`${title} - ${
            isBefore
              ? "Temizlik öncesi"
              : "Temizlik sonrası"
          }`}
          fill
          sizes="(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 33vw"
          draggable={false}
          className={styles.image}
        />
      ) : (
        <div className={styles.placeholder}>
          <ImageIcon
            size={34}
            strokeWidth={1}
            aria-hidden="true"
          />

          <span>
            {isBefore
              ? "Öncesi Görseli"
              : "Sonrası Görseli"}
          </span>

          <small>Görsel eklenecek</small>
        </div>
      )}
    </div>
  );
}

/* ========================================
   BEFORE & AFTER SLIDER
======================================== */

export default function BeforeAfterSlider({ work }) {
  const [position, setPosition] = useState(50);

  return (
    <div className={styles.slider}>
      {/* AFTER IMAGE */}

      <ComparisonImage
        src={work.afterImage}
        title={work.title}
        type="after"
      />

      {/* BEFORE IMAGE */}

      <div
        className={styles.beforeLayer}
        style={{
          clipPath: `inset(0 ${100 - position}% 0 0)`,
        }}
      >
        <ComparisonImage
          src={work.beforeImage}
          title={work.title}
          type="before"
        />
      </div>

      {/* BEFORE LABEL */}

      <span
        className={`${styles.imageLabel} ${styles.beforeLabel}`}
        aria-hidden="true"
      >
        Öncesi
      </span>

      {/* AFTER LABEL */}

      <span
        className={`${styles.imageLabel} ${styles.afterLabel}`}
        aria-hidden="true"
      >
        Sonrası
      </span>

      {/* COMPARISON DIVIDER */}

      <div
        className={styles.divider}
        style={{ left: `${position}%` }}
        aria-hidden="true"
      >
        <div className={styles.handle}>
          <ChevronLeft
            size={19}
            strokeWidth={1.8}
          />

          <ChevronRight
            size={19}
            strokeWidth={1.8}
          />
        </div>
      </div>

      {/* SLIDER CONTROL */}

      <input
        type="range"
        min="0"
        max="100"
        step="1"
        value={position}
        onChange={(event) =>
          setPosition(Number(event.target.value))
        }
        aria-label={`${work.title} öncesi ve sonrası karşılaştırması`}
        aria-valuetext={`Yüzde ${position} öncesi, yüzde ${100 - position} sonrası`}
        className={styles.range}
      />
    </div>
  );
}
