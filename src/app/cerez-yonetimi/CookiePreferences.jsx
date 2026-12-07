
"use client";

import {
  useState,
  useSyncExternalStore,
} from "react";


/* ========================================
   COOKIE CONFIGURATION
======================================== */

const COOKIE = "aras_cookie_preferences_v1";

const EVENT = "aras-cookie-preference-change";


/* ========================================
   COOKIE SUBSCRIPTION
======================================== */

function subscribe(callback) {
  window.addEventListener(EVENT, callback);

  window.addEventListener("focus", callback);

  return () => {
    window.removeEventListener(EVENT, callback);

    window.removeEventListener("focus", callback);
  };
}


/* ========================================
   READ COOKIE PREFERENCE
======================================== */

function snapshot() {
  return document.cookie
    .split(";")
    .some(
      (value) =>
        value.trim() === `${COOKIE}=necessary`
    )
    ? "necessary"
    : "";
}


/* ========================================
   SERVER SNAPSHOT
======================================== */

function serverSnapshot() {
  return "";
}


/* ========================================
   SAVE OR REMOVE COOKIE
======================================== */

function writePreference(save) {
  const secure =
    window.location.protocol === "https:"
      ? "; Secure"
      : "";

  document.cookie =
    `${COOKIE}=${save ? "necessary" : ""}; ` +
    `Path=/; ` +
    `Max-Age=${save ? 15552000 : 0}; ` +
    `SameSite=Lax${secure}`;

  window.dispatchEvent(new Event(EVENT));
}


/* ========================================
   COOKIE PREFERENCES COMPONENT
======================================== */

export default function CookiePreferences() {
  const preference = useSyncExternalStore(
    subscribe,
    snapshot,
    serverSnapshot
  );

  const [message, setMessage] = useState("");

  const buttonStyle = `
    min-h-12
    rounded-[8px]

    border border-brand

    px-5 py-3

    text-sm font-semibold
    text-brand

    transition-colors duration-300

    hover:bg-brand
    hover:text-white

    focus-visible:outline
    focus-visible:outline-offset-4
    focus-visible:outline-brand
  `;


  /* ========================================
     HANDLE COOKIE PREFERENCE
  ======================================== */

  function handlePreference(save) {
    try {
      writePreference(save);

      const stored =
        snapshot() === "necessary";

      setMessage(
        stored === save
          ? save
            ? "Tercihiniz kaydedildi."
            : "Tercihiniz sıfırlandı."
          : "Tarayıcı tercihin değişmesini engelledi. Çerez ayarlarınızı kontrol edin."
      );
    } catch {
      setMessage(
        "Tarayıcı çerez ayarlarına erişilemedi."
      );
    }
  }


  /* ========================================
     RENDER
  ======================================== */

  return (
    <div
      className="
        mt-8

        border-y border-brand/20

        py-7
      "
    >

      {/* ========================================
          NECESSARY COOKIES
      ======================================== */}

      <div
        className="
          flex flex-wrap
          items-center
          justify-between gap-3

          border-b border-brand/10

          pb-5
        "
      >
        <div>
          <h2
            className="
              font-heading
              text-lg font-semibold

              text-brand-dark
            "
          >
            Gerekli işlevler
          </h2>

          <p
            className="
              mt-2

              text-sm leading-relaxed
              text-[#526478]
            "
          >
            Site işlevleri ve tercih kaydı.
          </p>
        </div>

        <span
          className="
            text-sm font-semibold
            text-brand
          "
        >
          Gerekli
        </span>
      </div>


      {/* ========================================
          OPTIONAL COOKIES
      ======================================== */}

      <div
        className="
          flex flex-wrap
          items-center
          justify-between gap-3

          py-5
        "
      >
        <div>
          <h2
            className="
              font-heading

              text-lg font-semibold
              text-brand-dark
            "
          >
            Analiz ve pazarlama
          </h2>

          <p
            className="
              mt-2

              text-sm leading-relaxed
              text-[#526478]
            "
          >
            Bu panelde isteğe bağlı takip
            etkinleştirilmiyor.
          </p>
        </div>

        <span
          className="
            text-sm font-semibold
            text-brand-dark
          "
        >
          Kapalı
        </span>
      </div>


      {/* ========================================
          CURRENT COOKIE PREFERENCE
      ======================================== */}

      <p
        className="
          mb-4

          text-sm
          text-[#526478]
        "
      >
        {preference
          ? "Kaydedilen tercih: Yalnızca gerekli çerezler."
          : "Henüz kaydedilmiş bir tercih yok."}
      </p>


      {/* ========================================
          COOKIE CONTROL BUTTONS
      ======================================== */}

      <div
        className="
          flex flex-col gap-3
          sm:flex-row
        "
      >
        <button
          type="button"
          className={buttonStyle}
          onClick={() =>
            handlePreference(true)
          }
        >
          Yalnızca Gerekli Çerezler
        </button>

        <button
          type="button"
          className={buttonStyle}
          onClick={() =>
            handlePreference(false)
          }
        >
          Tercihi Sıfırla
        </button>
      </div>


      {/* STATUS MESSAGE */}

      <p
        role="status"
        className="
          mt-4 min-h-5

          text-sm text-brand-dark
        "
      >
        {message}
      </p>
    </div>
  );
}
