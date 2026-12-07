/* ========================================
   ARAS TEMİZLİK - CONTACT DATA
======================================== */

export const contact = {
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "",

  instagram: process.env.NEXT_PUBLIC_INSTAGRAM_URL || "",

  facebook: process.env.NEXT_PUBLIC_FACEBOOK_URL || "",

  tiktok: process.env.NEXT_PUBLIC_TIKTOK_URL || "",

  youtube: process.env.NEXT_PUBLIC_YOUTUBE_URL || "",

  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=" +
    encodeURIComponent("Koru Mahallesi, Çankaya, Ankara, Türkiye"),
};

/* ========================================
   FILE UPLOAD CONFIGURATION
======================================== */

export const uploadConfig = {
  maxFiles: 3,

  maxTotalSize: 3 * 1024 * 1024,

  allowedTypes: ["image/jpeg", "image/png", "image/webp"],
};
