import Link from "next/link";

import CookiePreferences from "./CookiePreferences";

/* ========================================
   PAGE METADATA
======================================== */

export const metadata = {
  title: "Çerez Politikası ve Yönetimi | Aras Temizlik",

  robots: {
    index: false,
    follow: true,
  },
};

/* ========================================
   COOKIE MANAGEMENT PAGE
======================================== */

export default function CookiePage() {
  return (
    <main
      className="
        site-container
        py-12 md:py-20
      "
    >
      <div className="mx-auto max-w-[950px]">
        {/* ========================================
            BREADCRUMB
        ======================================== */}

        <Link
          href="/"
          className="
            text-sm
            text-brand

            hover:underline
          "
        >
          Anasayfa
        </Link>

        {/* ========================================
            PAGE HEADER
        ======================================== */}

        <p
          className="
            mt-8

            text-[11px]
            font-semibold
            tracking-[0.18em]

            text-brand
          "
        >
          ARAS TEMİZLİK
        </p>

        <h1
          className="
            mt-4 font-heading

            text-[clamp(32px,4.5vw,64px)]

            font-bold
            leading-tight
            tracking-[-0.05em]

            text-brand-dark
          "
        >
          Çerez Yönetimi
        </h1>

        <p
          className="
            mt-5 max-w-[720px]

            text-[15px]
            leading-[1.85]

            text-[#526478]
          "
        >
          Bu panel, isteğe bağlı çerez tercihinizi kaydetmenizi veya
          sıfırlamanızı sağlar. Bu aşamada panel üzerinden analiz ve reklam
          çerezleri etkinleştirilmez.
        </p>

        {/* ========================================
            COOKIE PREFERENCES
        ======================================== */}

        <CookiePreferences />

        {/* ========================================
            COOKIE POLICY
        ======================================== */}

        <section
          id="cerez-politikasi"
          className="
            mt-12

            border-t border-brand/20

            pt-8
          "
        >
          <h2
            className="
              font-heading

              text-[28px]
              font-semibold
              tracking-[-0.04em]

              text-brand-dark
            "
          >
            Çerez Politikası
          </h2>

          <p
            className="
              mt-4

              border-l-2 border-brand/50
              pl-4

              text-sm leading-relaxed
              text-brand-dark
            "
          >
            Geliştirme taslağı: Canlı ortamın tam çerez envanteri, veri
            sorumlusu ve işleme şartları doğrulanarak tamamlanmalıdır.
          </p>

          {/* PREFERENCE COOKIE */}

          <h3
            className="
              mt-7 font-heading

              text-lg font-semibold
              text-brand-dark
            "
          >
            Tercih çerezi
          </h3>

          <p
            className="
              mt-3

              text-[15px]
              leading-[1.85]

              text-[#526478]
            "
          >
            Bu bileşen, yalnızca gerekli çerez tercihinizi hatırlamak için
            kullanıcı eylemiyle aras_cookie_preferences_v1 adlı birinci taraf
            çerezini en fazla 180 gün saklar. Tercihinizi sıfırlayarak bu çerezi
            silebilirsiniz.
          </p>

          {/* OPTIONAL COOKIES */}

          <h3
            className="
              mt-7 font-heading

              text-lg font-semibold
              text-brand-dark
            "
          >
            İsteğe bağlı çerezler
          </h3>

          <p
            className="
              mt-3

              text-[15px]
              leading-[1.85]

              text-[#526478]
            "
          >
            Bu geliştirme paketi analiz, reklam veya pazarlama komut dosyası
            yüklemez. Diğer proje ve barındırma bileşenlerinin çerezleri canlı
            ortamda denetlenmelidir. Gelecekte isteğe bağlı araçlar eklenirse
            ayrı, bilgilendirilmiş tercih mekanizması ve güncel envanter
            sağlanmalıdır.
          </p>

          {/* BROWSER SETTINGS */}

          <h3
            className="
              mt-7 font-heading

              text-lg font-semibold
              text-brand-dark
            "
          >
            Tarayıcı ayarları
          </h3>

          <p
            className="
              mt-3

              text-[15px]
              leading-[1.85]

              text-[#526478]
            "
          >
            Tarayıcınızın gizlilik ayarlarından çerezleri görüntüleyebilir,
            silebilir veya engelleyebilirsiniz. Bu ayarlar bazı site işlevlerini
            etkileyebilir.
          </p>

          {/* KVKK LINK */}

          <Link
            href="/kvkk"
            className="
              mt-8 inline-flex

              text-sm font-semibold
              text-brand

              hover:underline
            "
          >
            KVKK Aydınlatma Metni
          </Link>
        </section>
      </div>
    </main>
  );
}
