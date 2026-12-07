
"use client";

import {
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";

import Link from "next/link";

import {
  ArrowUpRight,
  ArrowRight,
  ChevronRight,
  ChevronLeft,
  Check,
  Phone,
  X,
  List,
  PanelLeftOpen,
} from "lucide-react";

import gsap from "gsap";
import { useGSAP } from "@gsap/react";

import { services } from "@/data/services";
import { company } from "@/data/company";

import ServiceVisual from "@/components/ui/ServiceVisual";

import styles from "./ServicesDirectory.module.css";

gsap.registerPlugin(useGSAP);

/* ========================================
   URL HASH CONTROL
======================================== */

function subscribeToHash(callback) {
  window.addEventListener("hashchange", callback);
  window.addEventListener("popstate", callback);
  window.addEventListener("aras-service-change", callback);

  return () => {
    window.removeEventListener("hashchange", callback);
    window.removeEventListener("popstate", callback);
    window.removeEventListener(
      "aras-service-change",
      callback
    );
  };
}

function getHashSnapshot() {
  return window.location.hash;
}

function getServerHashSnapshot() {
  return "";
}

/* ========================================
   WHATSAPP ICON
======================================== */

function WhatsAppIcon({ size = 20 }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.074-.297-.149-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.52.149-.174.198-.298.298-.496.099-.199.049-.372-.025-.521-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.075-.792.372-.272.298-1.04 1.016-1.04 2.479s1.065 2.876 1.213 3.074c.149.199 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />

      <path d="M11.999 0C5.372 0 0 5.373 0 12c0 2.12.552 4.19 1.602 6.016L0 24l6.15-1.61A11.95 11.95 0 0 0 12 24c6.627 0 12-5.373 12-12S18.626 0 11.999 0zM12 21.9a9.84 9.84 0 0 1-5.026-1.373l-.36-.214-3.65.956.975-3.557-.235-.376A9.85 9.85 0 0 1 2.1 12c0-5.459 4.441-9.9 9.9-9.9s9.9 4.441 9.9 9.9-4.441 9.9-9.9 9.9z" />
    </svg>
  );
}

/* ========================================
   SERVICE WHATSAPP LINK
======================================== */

function getWhatsAppLink(serviceTitle) {
  const message =
    `Merhaba, ${serviceTitle} hizmetiniz hakkında ` +
    "bilgi ve fiyat teklifi almak istiyorum.";

  return `https://wa.me/${
    company.whatsappNumber
  }?text=${encodeURIComponent(message)}`;
}

/* ========================================
   SERVICE LIST COMPONENT
======================================== */

function ServiceList({ activeSlug, onSelect }) {
  return (
    <nav aria-label="Temizlik hizmetleri">
      <ul className={styles.serviceList}>
        {services.map((service) => {
          const isActive = activeSlug === service.slug;

          return (
            <li key={service.id}>
              <button
                type="button"
                aria-current={
                  isActive ? "true" : undefined
                }
                aria-controls="selected-service-content"
                onClick={() => onSelect(service.slug)}
                className={`
                  ${styles.serviceButton}
                  ${isActive ? styles.activeService : ""}
                `}
              >
                <span className={styles.serviceNumber}>
                  {String(service.id).padStart(2, "0")}
                </span>

                <span className={styles.serviceName}>
                  {service.title}
                </span>

                <ChevronRight
                  size={17}
                  strokeWidth={1.6}
                  aria-hidden="true"
                  className={styles.serviceArrow}
                />
              </button>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

/* ========================================
   PREVIOUS / NEXT LINK COMPONENT
======================================== */

function ServiceStepLink({
  service,
  direction,
  onSelect,
}) {
  const isPrevious = direction === "previous";

  const label = isPrevious ? "Önceki" : "Sonraki";

  const content = (
    <>
      {isPrevious && (
        <ChevronLeft
          size={17}
          strokeWidth={1.7}
          aria-hidden="true"
        />
      )}

      <span>{label}</span>

      {!isPrevious && (
        <ChevronRight
          size={17}
          strokeWidth={1.7}
          aria-hidden="true"
        />
      )}
    </>
  );

  /* DISABLED LINK */

  if (!service) {
    return (
      <span
        role="link"
        aria-disabled="true"
        className={`
          ${styles.stepLink}
          ${styles.disabledStep}
          ${
            isPrevious
              ? styles.previousStep
              : styles.nextStep
          }
        `}
      >
        {content}
      </span>
    );
  }

  /* ACTIVE LINK */

  return (
    <a
      href={`/hizmetler#${service.slug}`}
      aria-label={`${label} hizmet: ${service.title}`}
      className={`
        ${styles.stepLink}
        ${
          isPrevious
            ? styles.previousStep
            : styles.nextStep
        }
      `}
      onClick={(event) => {
        if (
          event.ctrlKey ||
          event.metaKey ||
          event.shiftKey ||
          event.altKey ||
          event.button !== 0
        ) {
          return;
        }

        event.preventDefault();

        onSelect(service.slug);
      }}
    >
      {content}
    </a>
  );
}

/* ========================================
   SERVICES DIRECTORY
======================================== */

export default function ServicesDirectory() {
  const detailRef = useRef(null);
  const drawerRef = useRef(null);
  const drawerButtonRef = useRef(null);
  const scrollFrameRef = useRef(null);

  const [drawerOpen, setDrawerOpen] = useState(false);

  const hash = useSyncExternalStore(
    subscribeToHash,
    getHashSnapshot,
    getServerHashSnapshot
  );

  /* ========================================
     ACTIVE SERVICE
  ======================================== */

  let requestedSlug = "";

  try {
    requestedSlug = decodeURIComponent(
      hash.replace(/^#/, "")
    );
  } catch {
    requestedSlug = "";
  }

  const requestedIndex = services.findIndex(
    (service) => service.slug === requestedSlug
  );

  const activeIndex =
    requestedIndex >= 0 ? requestedIndex : 0;

  const activeService = services[activeIndex];

  /* PREVIOUS AND NEXT SERVICES */

  const previousService =
    activeIndex > 0
      ? services[activeIndex - 1]
      : null;

  const nextService =
    activeIndex < services.length - 1
      ? services[activeIndex + 1]
      : null;

  /* ========================================
     MOBILE DRAWER CONTROL
  ======================================== */

  const openDrawer = () => {
    const dialog = drawerRef.current;

    if (dialog && !dialog.open) {
      dialog.showModal();
      setDrawerOpen(true);
    }
  };

  const closeDrawer = () => {
    if (drawerRef.current?.open) {
      drawerRef.current.close();
    }

    setDrawerOpen(false);
  };

  /* ========================================
     SERVICE SELECTION
  ======================================== */

  const selectService = (slug) => {
    if (!services.some((item) => item.slug === slug)) {
      return;
    }

    if (window.location.hash !== `#${slug}`) {
      window.history.pushState(
        null,
        "",
        `#${slug}`
      );

      window.dispatchEvent(
        new Event("aras-service-change")
      );
    }

    closeDrawer();

    if (scrollFrameRef.current !== null) {
      window.cancelAnimationFrame(
        scrollFrameRef.current
      );
    }

    scrollFrameRef.current =
      window.requestAnimationFrame(() => {
        const detail = detailRef.current;

        if (detail) {
          const isMobile =
            window.innerWidth < 768;

          const top =
            detail.getBoundingClientRect().top;

          if (isMobile || top < 96) {
            detail.scrollIntoView({
              behavior: "instant",
              block: "start",
            });
          }
        }

        scrollFrameRef.current = null;
      });
  };

  /* ========================================
     CLEANUP SCROLL FRAME
  ======================================== */

  useEffect(() => {
    return () => {
      if (scrollFrameRef.current !== null) {
        window.cancelAnimationFrame(
          scrollFrameRef.current
        );
      }
    };
  }, []);

  /* ========================================
     CLOSE DRAWER ON DESKTOP RESIZE
  ======================================== */

  useEffect(() => {
    const media = window.matchMedia(
      "(min-width: 768px)"
    );

    const handleResize = (event) => {
      if (event.matches && drawerRef.current?.open) {
        drawerRef.current.close();
        setDrawerOpen(false);
      }
    };

    media.addEventListener("change", handleResize);

    return () => {
      media.removeEventListener(
        "change",
        handleResize
      );
    };
  }, []);

  /* ========================================
     PREVENT BACKGROUND SCROLL
  ======================================== */

  useEffect(() => {
    if (!drawerOpen) return;

    const previousOverflow =
      document.body.style.overflowY;

    document.body.style.overflowY = "hidden";

    return () => {
      document.body.style.overflowY =
        previousOverflow;
    };
  }, [drawerOpen]);

  /* ========================================
     NAVBAR HASH NAVIGATION
  ======================================== */

  useEffect(() => {
    if (!requestedSlug) return;

    const isValidService = services.some(
      (service) => service.slug === requestedSlug
    );

    if (!isValidService) return;

    const frame = window.requestAnimationFrame(() => {
      const detail = detailRef.current;

      if (!detail) return;

      if (detail.getBoundingClientRect().top < 96) {
        detail.scrollIntoView({
          behavior: "instant",
          block: "start",
        });
      }
    });

    return () => {
      window.cancelAnimationFrame(frame);
    };
  }, [requestedSlug]);

  /* ========================================
     GSAP SERVICE CHANGE ANIMATION
  ======================================== */

  useGSAP(
    () => {
      const media = gsap.matchMedia();

      media.add(
        "(prefers-reduced-motion: no-preference)",
        () => {
          const timeline = gsap.timeline({
            defaults: {
              ease: "power3.out",
            },
          });

          timeline.fromTo(
            "[data-service-heading]",
            {
              opacity: 0,
              y: 12,
            },
            {
              opacity: 1,
              y: 0,
              duration: 0.45,
            },
            0
          );

          timeline.fromTo(
            "[data-service-image]",
            {
              clipPath: "inset(0% 0% 12% 0%)",
              opacity: 0,
            },
            {
              clipPath: "inset(0% 0% 0% 0%)",
              opacity: 1,
              duration: 0.65,
            },
            0.08
          );

          timeline.fromTo(
            "[data-service-description]",
            {
              opacity: 0,
              y: 16,
            },
            {
              opacity: 1,
              y: 0,
              duration: 0.55,
              stagger: 0.08,
            },
            0.2
          );
        }
      );

      return () => media.revert();
    },
    {
      scope: detailRef,
      dependencies: [activeService.slug],
      revertOnUpdate: true,
    }
  );

  return (
    <div className={styles.page}>
      <div className="site-container">

        {/* ========================================
            PAGE HEADER
        ======================================== */}

        <header className={styles.pageHeader}>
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
              Hizmetlerimiz
            </span>
          </nav>

          <div className={styles.eyebrow}>
            <span className={styles.eyebrowLine} />

            <span>Aras Temizlik</span>
          </div>

          <h1 className={styles.pageTitle}>
            Temizliğin{" "}
            <span>her hali.</span>
          </h1>

          <p className={styles.pageDescription}>
            Yaşam alanlarınıza özel profesyonel
            temizlik çözümlerimizi keşfedin.
            İhtiyacınıza uygun hizmeti seçin.
          </p>
        </header>

        {/* ========================================
            MOBILE SERVICE TOOLBAR
        ======================================== */}

        <div className={styles.mobileToolbar}>

          {/* MOBILE SERVICE SELECT BUTTON */}

          <button
            ref={drawerButtonRef}
            type="button"
            aria-expanded={drawerOpen}
            aria-controls="mobile-service-drawer"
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

            <span>Hizmetleri Seç</span>

            <ChevronRight
              size={16}
              strokeWidth={1.6}
              aria-hidden="true"
              className={styles.toggleArrow}
            />
          </button>

          {/* ========================================
              PREVIOUS / NEXT SERVICE LINKS
          ======================================== */}

          <nav
            aria-label="Hizmetler arasında geçiş"
            className={styles.mobileServiceNavigation}
          >
            <ServiceStepLink
              service={previousService}
              direction="previous"
              onSelect={selectService}
            />

            <span
              className={styles.stepDivider}
              aria-hidden="true"
            />

            <ServiceStepLink
              service={nextService}
              direction="next"
              onSelect={selectService}
            />
          </nav>
        </div>

        {/* ========================================
            MAIN TWO COLUMN LAYOUT
        ======================================== */}

        <div className={styles.layout}>

          {/* DESKTOP & TABLET SIDEBAR */}

          <aside className={styles.sidebar}>
            <div className={styles.sidebarHeader}>
              <div className={styles.sidebarTitle}>
                <List
                  size={19}
                  strokeWidth={1.6}
                  aria-hidden="true"
                />

                <span>Hizmetlerimiz</span>
              </div>

              <span className={styles.serviceCount}>
                {String(services.length).padStart(2, "0")}
              </span>
            </div>

            <ServiceList
              activeSlug={activeService.slug}
              onSelect={selectService}
            />

            <div className={styles.sidebarContact}>
              <p>Yardıma mı ihtiyacınız var?</p>

              <a href={company.phoneHref}>
                <Phone
                  size={16}
                  strokeWidth={1.6}
                  aria-hidden="true"
                />

                <span>{company.phone}</span>
              </a>
            </div>
          </aside>

          {/* ========================================
              SELECTED SERVICE DETAIL
          ======================================== */}

          <article
            ref={detailRef}
            id="selected-service-content"
            aria-labelledby="selected-service-title"
            className={styles.detail}
          >

            {/* SERVICE HEADER */}

            <div
              data-service-heading
              className={styles.detailHeader}
            >
              <div className={styles.detailMetaRow}>
                <div className={styles.detailEyebrow}>
                  <span>
                    HİZMET /{" "}
                    {String(activeService.id).padStart(2, "0")}
                  </span>

                  <span
                    className={styles.detailEyebrowLine}
                  />

                  <span>ARAS TEMİZLİK</span>
                </div>

                {/* MOBILE SERVICE COUNTER */}

                <span className={styles.mobilePosition}>
                  {String(activeIndex + 1).padStart(2, "0")}

                  <span>/</span>

                  {String(services.length).padStart(2, "0")}
                </span>
              </div>

              <h2
                id="selected-service-title"
                className={styles.detailTitle}
                aria-live="polite"
              >
                {activeService.title}
              </h2>
            </div>

            {/* SERVICE IMAGE */}

            <div
              key={activeService.slug}
              data-service-image
              className={`group ${styles.detailImage}`}
            >
              <ServiceVisual
                service={activeService}
                sizes="
                  (max-width: 767px) 100vw,
                  (max-width: 1279px) 65vw,
                  70vw
                "
              />
            </div>

            {/* IMAGE CAPTION */}

            <div className={styles.imageCaption}>
              <span>
                <span className={styles.captionDot} />

                Aras Temizlik
              </span>

              <span>Ankara / Türkiye</span>
            </div>

            {/* SERVICE DESCRIPTION */}

            <div
              data-service-description
              className={styles.descriptionArea}
            >
              <h3 className={styles.descriptionTitle}>
                Hizmet Hakkında
              </h3>

              <p className={styles.descriptionLead}>
                {activeService.shortDescription}
              </p>

              <p className={styles.description}>
                {activeService.description}
              </p>
            </div>

            {/* SERVICE FEATURES */}

            <div
              data-service-description
              className={styles.featuresArea}
            >
              <h3 className={styles.featuresTitle}>
                Hizmet Kapsamı
              </h3>

              <ul className={styles.features}>
                {activeService.features.map((feature) => (
                  <li key={feature}>
                    <Check
                      size={18}
                      strokeWidth={1.7}
                      aria-hidden="true"
                    />

                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* ========================================
                CONTACT AREA
            ======================================== */}

            <div
              data-service-description
              className={styles.contactArea}
            >
              <div className={styles.contactText}>
                <h3>Size nasıl yardımcı olabiliriz?</h3>

                <p>
                  Hizmetimiz hakkında bilgi ve fiyat
                  teklifi almak için bize ulaşın.
                </p>
              </div>

              <div className={styles.actions}>

                {/* WHATSAPP BUTTON */}

                <a
                  href={getWhatsAppLink(
                    activeService.title
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`premium-button ${styles.offerButton}`}
                >
                  <WhatsAppIcon size={20} />

                  <span>Teklif Al</span>

                  <ArrowUpRight
                    size={18}
                    strokeWidth={1.6}
                    aria-hidden="true"
                  />
                </a>

                {/* PHONE BUTTON */}

                <a
                  href={company.phoneHref}
                  className={styles.phoneButton}
                >
                  <Phone
                    size={18}
                    strokeWidth={1.6}
                    aria-hidden="true"
                  />

                  <span>Bizi Arayın</span>
                </a>
              </div>
            </div>
          </article>
        </div>

        {/* PAGE BOTTOM */}

        <div className={styles.pageBottom}>
          <Link
            href="/#hizmetlerimiz"
            className={styles.backLink}
          >
            <span>Anasayfaya Dön</span>

            <ArrowRight
              size={18}
              strokeWidth={1.6}
              aria-hidden="true"
            />
          </Link>
        </div>
      </div>

      {/* ========================================
          MOBILE SERVICE DRAWER
      ======================================== */}

      <dialog
        ref={drawerRef}
        id="mobile-service-drawer"
        aria-labelledby="mobile-drawer-title"
        className={styles.drawer}
        onClose={() => {
          setDrawerOpen(false);
        }}
        onClick={(event) => {
          if (event.target === event.currentTarget) {
            closeDrawer();
          }
        }}
      >
        <div className={styles.drawerInner}>

          {/* DRAWER HEADER */}

          <div className={styles.drawerHeader}>
            <div>
              <span className={styles.drawerEyebrow}>
                ARAS TEMİZLİK
              </span>

              <h2 id="mobile-drawer-title">
                Hizmetlerimiz
              </h2>
            </div>

            <button
              type="button"
              autoFocus
              aria-label="Hizmet menüsünü kapat"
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

          <p className={styles.drawerDescription}>
            İncelemek istediğiniz hizmeti seçin.
          </p>

          {/* DRAWER SERVICE LIST */}

          <div className={styles.drawerList}>
            <ServiceList
              activeSlug={activeService.slug}
              onSelect={selectService}
            />
          </div>

          {/* DRAWER FOOTER */}

          <div className={styles.drawerFooter}>
            <span>Aras Temizlik</span>

            <span>Ankara, Türkiye</span>
          </div>
        </div>
      </dialog>
    </div>
  );
}
