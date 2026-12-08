
"use client";

import {
  useEffect,
  useRef,
  useState,
} from "react";

import Link from "next/link";

import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  PanelLeftOpen,
  X,
} from "lucide-react";

import FaqAccordion from "@/components/ui/FaqAccordion";

import {
  faqCategories,
  faqs,
} from "@/data/faq";

import styles from "./ServicesDirectory.module.css";


/* ========================================
   FORMAT NUMBER
======================================== */

function formatNumber(value) {
  return String(value).padStart(2, "0");
}


/* ========================================
   PREVIOUS / NEXT CATEGORY
======================================== */

function CategoryStep({
  direction,
  disabled,
  onClick,
}) {
  const isPrevious = direction === "previous";

  return (
    <button
      type="button"
      disabled={disabled}
      onClick={onClick}

      aria-label={
        isPrevious
          ? "Önceki kategori"
          : "Sonraki kategori"
      }

      className={`
        ${styles.stepLink}

        ${
          isPrevious
            ? styles.previousStep
            : styles.nextStep
        }

        ${
          disabled
            ? styles.disabledStep
            : ""
        }
      `}
    >
      {isPrevious && (
        <ChevronLeft
          size={17}
          strokeWidth={1.7}
          aria-hidden="true"
        />
      )}

      <span>
        {isPrevious ? "Önceki" : "Sonraki"}
      </span>

      {!isPrevious && (
        <ChevronRight
          size={17}
          strokeWidth={1.7}
          aria-hidden="true"
        />
      )}
    </button>
  );
}


/* ========================================
   MOBILE FAQ DIRECTORY
======================================== */

export default function FaqMobileDirectory() {
  const [activeIndex, setActiveIndex] =
    useState(0);

  const [drawerOpen, setDrawerOpen] =
    useState(false);

  const drawerRef = useRef(null);

  const drawerButtonRef = useRef(null);

  const detailRef = useRef(null);

  const headingRef = useRef(null);

  const scrollFrameRef = useRef(null);


  /* ========================================
     ACTIVE CATEGORY
  ======================================== */

  const activeCategory =
    faqCategories[activeIndex];

  const categoryCount =
    faqCategories.length;

  const startIndex = faqCategories
    .slice(0, activeIndex)
    .reduce(
      (total, category) =>
        total + category.questions.length,
      0
    );


  /* ========================================
     OPEN CATEGORY DRAWER
  ======================================== */

  const openDrawer = () => {
    const dialog = drawerRef.current;

    if (dialog && !dialog.open) {
      dialog.showModal();

      setDrawerOpen(true);
    }
  };


  /* ========================================
     CLOSE CATEGORY DRAWER
  ======================================== */

  const closeDrawer = () => {
    if (drawerRef.current?.open) {
      drawerRef.current.close();
    }

    setDrawerOpen(false);
  };


  /* ========================================
     SELECT CATEGORY
  ======================================== */

  const selectCategory = (index) => {
    if (
      index < 0 ||
      index >= categoryCount
    ) {
      return;
    }

    setActiveIndex(index);

    closeDrawer();


    /*
      Önceki bekleyen scroll işlemini
      iptal ediyoruz.
    */

    if (scrollFrameRef.current !== null) {
      window.cancelAnimationFrame(
        scrollFrameRef.current
      );
    }


    /*
      Yeni kategori seçildiğinde
      soruların başlangıcına ilerle.
    */

    scrollFrameRef.current =
      window.requestAnimationFrame(() => {
        headingRef.current?.focus({
          preventScroll: true,
        });

        detailRef.current?.scrollIntoView({
          behavior: "instant",
          block: "start",
        });

        scrollFrameRef.current = null;
      });
  };


  /* ========================================
     PREVENT BACKGROUND SCROLL
  ======================================== */

  useEffect(() => {
    if (!drawerOpen) return;

    const previousOverflow =
      document.body.style.overflowY;

    document.body.style.overflowY =
      "hidden";

    return () => {
      document.body.style.overflowY =
        previousOverflow;
    };
  }, [drawerOpen]);


  /* ========================================
     RESPONSIVE DRAWER CONTROL
  ======================================== */

  useEffect(() => {
    const media = window.matchMedia(
      "(min-width: 768px)"
    );

    const handleResize = (event) => {
      if (
        event.matches &&
        drawerRef.current?.open
      ) {
        drawerRef.current.close();

        setDrawerOpen(false);
      }
    };

    media.addEventListener(
      "change",
      handleResize
    );

    return () => {
      media.removeEventListener(
        "change",
        handleResize
      );

      if (scrollFrameRef.current !== null) {
        window.cancelAnimationFrame(
          scrollFrameRef.current
        );
      }
    };
  }, []);


  /* ========================================
     MOBILE PAGE RENDER
  ======================================== */

  return (
    <div
      className={`
        ${styles.page}

        min-w-0

        md:hidden
      `}
    >
      <div className="site-container">


        {/* ========================================
            MOBILE PAGE HEADER
        ======================================== */}

        <header className={styles.pageHeader}>

          {/* BREADCRUMB */}

          <nav
            aria-label="Sayfa konumu"
            className={styles.breadcrumb}
          >
            <Link href="/">
              Anasayfa
            </Link>

            <ChevronRight
              size={13}
              aria-hidden="true"
            />

            <span aria-current="page">
              Sıkça Sorulan Sorular
            </span>
          </nav>


          {/* EYEBROW */}

          <div className={styles.eyebrow}>
            <span
              className={styles.eyebrowLine}
              aria-hidden="true"
            />

            <span>
              Aras Temizlik
            </span>
          </div>


          {/* PAGE TITLE */}

          <h1 className={styles.pageTitle}>
            Sıkça Sorulan{" "}

            <span>
              Sorular.
            </span>
          </h1>


          {/* PAGE DESCRIPTION */}

          <p className={styles.pageDescription}>
            Temizlik hizmetlerimiz ve çalışma
            sürecimiz hakkında merak ettiğiniz
            soruların cevaplarını keşfedin.
          </p>


          {/* FAQ COUNT */}

          <div
            className="
              mt-4

              flex flex-wrap
              items-center gap-3

              text-[11px]
              font-medium

              text-brand
            "
          >
            <span>
              {faqs.length} Soru
            </span>

            <span
              aria-hidden="true"
              className="
                h-px w-4
                bg-brand/40
              "
            />

            <span>
              {categoryCount} Kategori
            </span>
          </div>

        </header>


        {/* ========================================
            STICKY MOBILE TOOLBAR
        ======================================== */}

        <div className={styles.mobileToolbar}>

          {/* CATEGORY SELECT BUTTON */}

          <button
            ref={drawerButtonRef}
            type="button"

            aria-expanded={drawerOpen}

            aria-controls="mobile-faq-drawer"

            aria-haspopup="dialog"

            onClick={openDrawer}

            className={styles.mobileToggle}
          >
            <span className={styles.toggleIcon}>

              <span
                className={styles.pulseRing}
                aria-hidden="true"
              />

              <PanelLeftOpen
                size={19}
                strokeWidth={1.6}
                aria-hidden="true"
              />

            </span>

            <span>
              Kategori Seç
            </span>

            <ChevronRight
              size={16}
              strokeWidth={1.6}
              aria-hidden="true"

              className={styles.toggleArrow}
            />
          </button>


          {/* ========================================
              PREVIOUS / NEXT NAVIGATION
          ======================================== */}

          <nav
            aria-label="Soru kategorileri arasında geçiş"

            className={
              styles.mobileServiceNavigation
            }
          >
            <CategoryStep
              direction="previous"

              disabled={activeIndex === 0}

              onClick={() =>
                selectCategory(activeIndex - 1)
              }
            />

            <span
              aria-hidden="true"

              className={styles.stepDivider}
            />

            <CategoryStep
              direction="next"

              disabled={
                activeIndex === categoryCount - 1
              }

              onClick={() =>
                selectCategory(activeIndex + 1)
              }
            />
          </nav>

        </div>


        {/* ========================================
            ACTIVE CATEGORY CONTENT
        ======================================== */}

        <div className={styles.layout}>

          <section
            ref={detailRef}

            aria-labelledby="mobile-faq-category-title"

            className={styles.detail}
          >

            {/* CATEGORY HEADER */}

            <div className={styles.detailHeader}>

              <div
                className={styles.detailMetaRow}
              >

                <div
                  className={styles.detailEyebrow}
                >
                  <span>
                    KATEGORİ /{" "}

                    {formatNumber(activeIndex + 1)}
                  </span>

                  <span
                    aria-hidden="true"

                    className={
                      styles.detailEyebrowLine
                    }
                  />

                  <span>
                    ARAS TEMİZLİK
                  </span>
                </div>


                {/* CATEGORY POSITION */}

                <span
                  className={styles.mobilePosition}
                >
                  {formatNumber(activeIndex + 1)}

                  <span>/</span>

                  {formatNumber(categoryCount)}
                </span>

              </div>


              {/* CATEGORY TITLE */}

              <h2
                ref={headingRef}

                id="mobile-faq-category-title"

                tabIndex={-1}

                className={styles.detailTitle}
              >
                {activeCategory.title}
              </h2>


              {/* CATEGORY QUESTION COUNT */}

              <p
                className="
                  mt-3

                  text-[12px]
                  font-medium

                  text-muted
                "
              >
                {activeCategory.questions.length}
                {" "}Soru
              </p>

            </div>


            {/* ========================================
                FAQ ACCORDION
            ======================================== */}

            <div
              key={activeCategory.id}
            >
              <FaqAccordion
                items={activeCategory.questions}

                groupName={
                  `mobile-faq-${activeCategory.id}`
                }

                startIndex={startIndex}
              />
            </div>


            {/* ========================================
                BOTTOM CATEGORY NAVIGATION
            ======================================== */}

            <div
              className="
                mt-6

                flex items-center
                justify-between gap-3

                border-b
                border-brand/10

                pb-4
              "
            >
              <CategoryStep
                direction="previous"

                disabled={activeIndex === 0}

                onClick={() =>
                  selectCategory(activeIndex - 1)
                }
              />

              <span
                className="
                  text-[11px]
                  font-medium

                  tabular-nums

                  text-muted
                "
              >
                {formatNumber(activeIndex + 1)}

                {" / "}

                {formatNumber(categoryCount)}
              </span>

              <CategoryStep
                direction="next"

                disabled={
                  activeIndex === categoryCount - 1
                }

                onClick={() =>
                  selectCategory(activeIndex + 1)
                }
              />
            </div>

          </section>

        </div>


        {/* ========================================
            RETURN TO HOMEPAGE
        ======================================== */}

        <div className={styles.pageBottom}>

          <Link
            href="/#merak-edilen-sorular"

            className={styles.backLink}
          >
            <span>
              Anasayfaya Dön
            </span>

            <ArrowRight
              size={18}
              strokeWidth={1.6}
              aria-hidden="true"
            />
          </Link>

        </div>

      </div>


      {/* ========================================
          MOBILE CATEGORY DRAWER
      ======================================== */}

      <dialog
        ref={drawerRef}

        id="mobile-faq-drawer"

        aria-labelledby="mobile-faq-drawer-title"

        className={styles.drawer}

        onClose={() => {
          setDrawerOpen(false);
        }}

        onClick={(event) => {
          if (
            event.target === event.currentTarget
          ) {
            closeDrawer();
          }
        }}
      >
        <div className={styles.drawerInner}>


          {/* ========================================
              DRAWER HEADER
          ======================================== */}

          <div className={styles.drawerHeader}>

            <div>
              <span
                className={styles.drawerEyebrow}
              >
                ARAS TEMİZLİK
              </span>

              <h2 id="mobile-faq-drawer-title">
                Soru Kategorileri
              </h2>
            </div>


            {/* CLOSE BUTTON */}

            <button
              type="button"

              aria-label="Kategori menüsünü kapat"

              onClick={closeDrawer}

              className={styles.drawerClose}
            >
              <X
                size={23}
                strokeWidth={1.5}
                aria-hidden="true"
              />
            </button>

          </div>


          {/* DRAWER DESCRIPTION */}

          <p
            className={styles.drawerDescription}
          >
            İncelemek istediğiniz soru
            kategorisini seçin.
          </p>


          {/* ========================================
              CATEGORY LIST
          ======================================== */}

          <div className={styles.drawerList}>

            <nav aria-label="Soru kategorileri">

              <ul className={styles.serviceList}>

                {faqCategories.map(
                  (category, index) => {
                    const isActive =
                      activeIndex === index;

                    return (
                      <li key={category.id}>

                        <button
                          type="button"

                          aria-current={
                            isActive
                              ? "true"
                              : undefined
                          }

                          onClick={() =>
                            selectCategory(index)
                          }

                          className={`
                            ${styles.serviceButton}

                            ${
                              isActive
                                ? styles.activeService
                                : ""
                            }
                          `}
                        >

                          {/* CATEGORY NUMBER */}

                          <span
                            className={
                              styles.serviceNumber
                            }
                          >
                            {formatNumber(index + 1)}
                          </span>


                          {/* CATEGORY NAME */}

                          <span
                            className={
                              styles.serviceName
                            }
                          >
                            {category.title}
                          </span>


                          {/* CATEGORY ARROW */}

                          <ChevronRight
                            size={17}
                            strokeWidth={1.6}
                            aria-hidden="true"

                            className={
                              styles.serviceArrow
                            }
                          />

                        </button>

                      </li>
                    );
                  }
                )}

              </ul>

            </nav>

          </div>


          {/* ========================================
              DRAWER FOOTER
          ======================================== */}

          <div className={styles.drawerFooter}>

            <span>
              Aras Temizlik
            </span>

            <span>
              Ankara, Türkiye
            </span>

          </div>

        </div>
      </dialog>

    </div>
  );
}
