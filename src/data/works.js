/* ========================================
   ARAS TEMİZLİK - WORKS DATA
======================================== */

export const works = [
  /* ========================================
     01 - KOLTUK YIKAMA
  ======================================== */

  {
    id: 1,

    slug: "koltuk-yikama-01",

    title: "Koltuk Yıkama",

    category: "Koltuk Temizliği",

    beforeImage: "/images/works/koltuk-yikama-before.webp",

    afterImage: "/images/works/koltuk-yikama-after.webp",

    description:
      "Koltuk temizliği öncesi ve sonrası karşılaştırması. Temsili görsel.",

    featured: true,
  },

  /* ========================================
     02 - HALI YIKAMA
  ======================================== */

  {
    id: 2,

    slug: "hali-yikama-01",

    title: "Halı Yıkama",

    category: "Halı Temizliği",

    beforeImage: "/images/works/hali-yikama-before.webp",

    afterImage: "/images/works/hali-yikama-after.webp",

    description:
      "Halı temizliği öncesi ve sonrası karşılaştırması. Temsili görsel.",

    featured: true,
  },

  /* ========================================
     03 - ARAÇ KOLTUĞU YIKAMA
  ======================================== */

  {
    id: 3,

    slug: "arac-koltugu-yikama-01",

    title: "Araç Koltuğu Yıkama",

    category: "Araç Temizliği",

    beforeImage: "/images/works/arac-koltugu-before.webp",

    afterImage: "/images/works/arac-koltugu-after.webp",

    description:
      "Araç koltuğu temizliği öncesi ve sonrası karşılaştırması. Temsili görsel.",

    featured: true,
  },
];

/* ========================================
   FEATURED WORKS - HOME PAGE
======================================== */

export const featuredWorks = works.filter((work) => work.featured).slice(0, 3);
