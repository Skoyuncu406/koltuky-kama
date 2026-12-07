export const company = {
  name: "Aras Temizlik",

  shortName: "aras",

  phone: "0544 203 06 62",

  phoneHref: "tel:+905442030662",

  whatsappNumber: "905442030662",

  whatsappMessage:
    "Merhaba, koltuk temizliği hizmetiniz hakkında bilgi ve fiyat teklifi almak istiyorum.",

  email: "",

  address: "Koru Mahallesi, Çankaya / Ankara",

  city: "Ankara",

  district: "Çankaya",
};

export const whatsappLink = `https://wa.me/${
  company.whatsappNumber
}?text=${encodeURIComponent(company.whatsappMessage)}`;
