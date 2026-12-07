import Link from "next/link";

import { company } from "@/data/company";
import { contact } from "@/data/contact";

/* ========================================
   PAGE METADATA
======================================== */

export const metadata = {
  title: "KVKK Aydınlatma Metni | Aras Temizlik",

  robots: {
    index: false,
    follow: true,
  },
};

/* ========================================
   KVKK CONTENT
======================================== */

const blocks = [
  [
    "1. Veri sorumlusu",

    "[Firmanın resmi unvanı, açık adresi, varsa temsilcisi ve başvuru iletişim bilgileri doğrulanarak eklenecektir.]",
  ],

  [
    "2. İşlenen veriler ve toplama yöntemi",

    "Teklif formunda ad soyad, telefon, e-posta, seçilen hizmet, mesaj ve isteğe bağlı fotoğraflar elektronik ortamda toplanır. Form, bu bilgileri sunucu üzerinden e-posta ekiyle birlikte ilgili firma adresine iletecek şekilde hazırlanmıştır. Telefon ve diğer iletişim kanallarının fiili işleyişi ayrıca doğrulanacaktır.",
  ],

  [
    "3. İşleme amaçları ve hukuki sebepler",

    "Teklif taleplerini değerlendirme, iletişim kurma ve hizmeti planlama amaçları öngörülmektedir. [Her veri işleme amacı için geçerli hukuki sebep ve varsa diğer amaçlar firma tarafından belirlenecektir.]",
  ],

  [
    "4. Verilerin aktarılması ve saklanması",

    "[Barındırma ve SMTP sağlayıcıları, alıcı grupları, aktarım amaçları, varsa yurt dışı aktarım koşulları, e-posta ve diğer kayıtların saklama süreleri fiili işleyişe göre eklenecektir.]",
  ],

  [
    "5. İlgili kişinin hakları",

    "6698 sayılı Kanun'un 11. maddesi kapsamında verilerin işlenip işlenmediğini öğrenme, bilgi talep etme, işleme amacını ve amaca uygun kullanımı öğrenme, aktarım yapılan üçüncü kişileri bilme, düzeltme, koşulları oluştuğunda silme veya yok etme, ilgili işlemlerin üçüncü kişilere bildirilmesini isteme, yalnızca otomatik analiz sonucu aleyhe doğan sonuca itiraz etme ve hukuka aykırı işleme nedeniyle zararın giderilmesini talep etme hakları bulunmaktadır.",
  ],
];

/* ========================================
   KVKK PAGE
======================================== */

export default function KvkkPage() {
  const email = contact.email || company.email;

  return (
    <main
      className="
        site-container
        py-12 md:py-20
      "
    >
      <div className="mx-auto max-w-[950px]">
        {/* BACK TO HOME */}

        <Link
          href="/"
          className="
            text-sm text-brand
            hover:underline
          "
        >
          Anasayfa
        </Link>

        {/* PAGE EYEBROW */}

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

        {/* PAGE TITLE */}

        <h1
          className="
            mt-4 font-heading

            text-[clamp(32px,4.5vw,64px)]

            font-bold leading-tight
            tracking-[-0.05em]

            text-brand-dark
          "
        >
          KVKK Aydınlatma Metni
        </h1>

        {/* DEVELOPMENT NOTICE */}

        <p
          className="
            mt-6
            border-l-2 border-brand/50

            pl-4

            text-sm leading-relaxed
            text-brand-dark
          "
        >
          Geliştirme taslağı: Bu metin resmi firma bilgileri ve gerçek veri
          işleme süreçleriyle tamamlanıp doğrulanmadan yayıma hazır değildir.
        </p>

        {/* KVKK ARTICLES */}

        <div
          className="
            mt-10

            divide-y divide-brand/15
          "
        >
          {blocks.map(([heading, body]) => (
            <section key={heading} className="py-6">
              <h2
                className="
                  font-heading
                  text-xl font-semibold

                  text-brand-dark
                "
              >
                {heading}
              </h2>

              <p
                className="
                  mt-3

                  text-[15px]
                  leading-[1.85]

                  text-[#526478]
                "
              >
                {body}
              </p>
            </section>
          ))}

          {/* CONTACT & APPLICATION */}

          <section className="py-6">
            <h2
              className="
                font-heading
                text-xl font-semibold
                text-brand-dark
              "
            >
              6. Başvuru ve iletişim
            </h2>

            <p
              className="
                mt-3

                text-[15px]
                leading-[1.85]

                text-[#526478]
              "
            >
              [Kanuna uygun başvuru yöntemi, resmi adres ve gerekli bilgiler
              eklenecektir.]
            </p>

            <p className="mt-3 text-sm text-brand-dark">
              Genel iletişim:{" "}
              <a href={company.phoneHref} className="hover:underline">
                {company.phone}
              </a>
              {email && (
                <>
                  {" · "}

                  <a
                    href={`mailto:${email}`}
                    className="break-all hover:underline"
                  >
                    {email}
                  </a>
                </>
              )}
            </p>
          </section>
        </div>

        {/* COOKIE MANAGEMENT LINK */}

        <Link
          href="/cerez-yonetimi"
          className="
            mt-6 inline-flex

            text-sm font-semibold
            text-brand

            hover:underline
          "
        >
          Çerez Politikası ve Yönetimi
        </Link>
      </div>
    </main>
  );
}
