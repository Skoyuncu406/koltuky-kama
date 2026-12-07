import { NextResponse } from "next/server";

import nodemailer from "nodemailer";

import { services } from "@/data/services";

import { uploadConfig } from "@/data/contact";

/* ========================================
   NODE.JS RUNTIME
======================================== */

export const runtime = "nodejs";

/* ========================================
   API RESPONSE HELPER
======================================== */

function errorResponse(message, status = 400) {
  return NextResponse.json(
    {
      success: false,
      message,
    },
    { status },
  );
}

/* ========================================
   FORM FIELD HELPER
======================================== */

function getText(formData, key) {
  const value = formData.get(key);

  return typeof value === "string" ? value.trim() : "";
}

/* ========================================
   IMAGE SIGNATURE VALIDATION
======================================== */

function detectImageType(buffer) {
  if (buffer.length < 12) {
    return null;
  }

  /* JPEG */

  if (buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff) {
    return {
      mime: "image/jpeg",
      extension: "jpg",
    };
  }

  /* PNG */

  const pngSignature = Buffer.from([
    0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a,
  ]);

  if (buffer.subarray(0, 8).equals(pngSignature)) {
    return {
      mime: "image/png",
      extension: "png",
    };
  }

  /* WEBP */

  if (
    buffer.toString("ascii", 0, 4) === "RIFF" &&
    buffer.toString("ascii", 8, 12) === "WEBP"
  ) {
    return {
      mime: "image/webp",
      extension: "webp",
    };
  }

  return null;
}

/* ========================================
   CONTACT API - POST REQUEST
======================================== */

export async function POST(request) {
  try {
    /* ========================================
       SAME ORIGIN CHECK
    ======================================== */

    const origin = request.headers.get("origin");

    const allowedOrigin =
      process.env.CONTACT_ALLOWED_ORIGIN || new URL(request.url).origin;

    if (origin && origin !== allowedOrigin) {
      return errorResponse("Geçersiz istek kaynağı.", 403);
    }

    /* ========================================
       REQUEST SIZE CHECK
    ======================================== */

    const contentLength = Number(request.headers.get("content-length") || 0);

    const maxRequestSize = uploadConfig.maxTotalSize + 512 * 1024;

    if (contentLength > maxRequestSize) {
      return errorResponse("Yüklenen dosyaların toplam boyutu çok büyük.", 413);
    }

    const contentType = request.headers.get("content-type") || "";

    if (!contentType.startsWith("multipart/form-data")) {
      return errorResponse("Geçersiz form verisi.", 415);
    }

    /* ========================================
       READ FORM DATA
    ======================================== */

    let formData;

    try {
      formData = await request.formData();
    } catch {
      return errorResponse("Form verileri okunamadı.");
    }

    /* ========================================
       SPAM HONEYPOT
    ======================================== */

    if (getText(formData, "website")) {
      return errorResponse("Talebiniz doğrulanamadı.", 400);
    }

    /* ========================================
       CONTACT FORM FIELDS
    ======================================== */

    const name = getText(formData, "name");

    const phone = getText(formData, "phone");

    const email = getText(formData, "email");

    const service = getText(formData, "service");

    const message = getText(formData, "message");

    const images = formData.getAll("images");

    /* ========================================
       REQUIRED FIELD VALIDATION
    ======================================== */

    if (!name || !phone || !email || !service || !message) {
      return errorResponse("Lütfen tüm zorunlu alanları doldurun.");
    }

    /* NAME VALIDATION */

    if (name.length < 2 || name.length > 100 || /[\r\n]/.test(name)) {
      return errorResponse("Lütfen geçerli bir ad soyad giriniz.");
    }

    /* EMAIL VALIDATION */

    const emailPattern = /^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]+$/;

    if (email.length > 254 || !emailPattern.test(email)) {
      return errorResponse("Lütfen geçerli bir e-posta adresi giriniz.");
    }

    /* PHONE VALIDATION */

    const phoneDigits = phone.replace(/\D/g, "");

    if (
      phone.length > 25 ||
      phoneDigits.length < 10 ||
      phoneDigits.length > 15 ||
      !/^[+\d\s().-]+$/.test(phone)
    ) {
      return errorResponse("Lütfen geçerli bir telefon numarası giriniz.");
    }

    /* MESSAGE VALIDATION */

    if (message.length < 10 || message.length > 2000) {
      return errorResponse(
        "Mesajınız 10 ile 2000 karakter arasında olmalıdır.",
      );
    }

    /* ========================================
       SERVICE VALIDATION
    ======================================== */

    const selectedService = services.find((item) => item.slug === service);

    if (!selectedService && service !== "diger") {
      return errorResponse("Lütfen geçerli bir hizmet seçiniz.");
    }

    const serviceTitle =
      selectedService?.title || "Diğer / Birden fazla hizmet";

    /* ========================================
       FILE COUNT VALIDATION
    ======================================== */

    if (images.length > uploadConfig.maxFiles) {
      return errorResponse("En fazla 3 fotoğraf yükleyebilirsiniz.");
    }

    /* ========================================
       FILE SIZE & TYPE VALIDATION
    ======================================== */

    let totalSize = 0;

    const attachments = [];

    for (let index = 0; index < images.length; index++) {
      const file = images[index];

      if (
        !file ||
        typeof file === "string" ||
        typeof file.arrayBuffer !== "function"
      ) {
        return errorResponse("Geçersiz fotoğraf dosyası.");
      }

      if (file.size === 0 || !uploadConfig.allowedTypes.includes(file.type)) {
        return errorResponse(
          "Yalnızca JPG, PNG ve WebP fotoğrafları yüklenebilir.",
        );
      }

      totalSize += file.size;

      if (totalSize > uploadConfig.maxTotalSize) {
        return errorResponse(
          "Fotoğrafların toplam boyutu 3 MB sınırını aşmamalıdır.",
          413,
        );
      }

      /* READ IMAGE CONTENT */

      const buffer = Buffer.from(await file.arrayBuffer());

      /* VALIDATE FILE SIGNATURE */

      const detectedType = detectImageType(buffer);

      if (!detectedType || detectedType.mime !== file.type) {
        return errorResponse(
          "Yüklenen dosya geçerli bir fotoğraf formatında değil.",
        );
      }

      /* ADD IMAGE AS MAIL ATTACHMENT */

      attachments.push({
        filename: `talep-fotograf-${index + 1}.` + detectedType.extension,

        content: buffer,

        contentType: detectedType.mime,

        contentDisposition: "attachment",
      });
    }

    /* ========================================
       SMTP ENVIRONMENT VALIDATION
    ======================================== */

    const smtpHost = process.env.SMTP_HOST;

    const smtpPort = Number(process.env.SMTP_PORT || 465);

    const smtpUser = process.env.SMTP_USER;

    const smtpPass = process.env.SMTP_PASS;

    const smtpFrom = process.env.SMTP_FROM || smtpUser;

    const contactTo = process.env.CONTACT_TO;

    if (
      !smtpHost ||
      !smtpUser ||
      !smtpPass ||
      !smtpFrom ||
      !contactTo ||
      ![465, 587].includes(smtpPort)
    ) {
      console.error("Contact API: SMTP ayarları eksik veya geçersiz.");

      return errorResponse(
        "E-posta hizmetimiz şu anda kullanılamıyor. Lütfen telefon veya WhatsApp üzerinden bize ulaşın.",
        503,
      );
    }

    /* ========================================
       SMTP TRANSPORTER
    ======================================== */

    const transporter = nodemailer.createTransport({
      host: smtpHost,

      port: smtpPort,

      secure: smtpPort === 465,

      requireTLS: smtpPort === 587,

      auth: {
        user: smtpUser,
        pass: smtpPass,
      },

      connectionTimeout: 10000,

      greetingTimeout: 10000,

      socketTimeout: 20000,

      disableFileAccess: true,

      disableUrlAccess: true,
    });

    /* ========================================
       REQUEST DATE
    ======================================== */

    const requestDate = new Intl.DateTimeFormat("tr-TR", {
      dateStyle: "long",

      timeStyle: "short",

      timeZone: "Europe/Istanbul",
    }).format(new Date());

    /* ========================================
       EMAIL CONTENT
    ======================================== */

    const mailText = [
      "ARAS TEMİZLİK",
      "YENİ ONLINE TEKLİF TALEBİ",
      "",
      "Web sitesi üzerinden yeni bir teklif talebi oluşturuldu.",
      "",
      `Ad Soyad: ${name}`,
      `Telefon: ${phone}`,
      `E-posta: ${email}`,
      `Hizmet: ${serviceTitle}`,
      `Talep Tarihi: ${requestDate}`,
      `Eklenen Fotoğraf: ${attachments.length}`,
      "",
      "MÜŞTERİ MESAJI",
      "------------------------------",
      message,
      "",
      "Bu talep Aras Temizlik web sitesi üzerinden gönderilmiştir.",
      "",
      "Yanıtla seçeneği ile müşterinin e-posta adresine dönüş yapabilirsiniz.",
    ].join("\n");

    /* ========================================
       SEND EMAIL
    ======================================== */

    const info = await transporter.sendMail({
      from: {
        name: "Aras Temizlik Web Sitesi",
        address: smtpFrom,
      },

      to: contactTo,

      replyTo: {
        address: email,
      },

      subject: `Yeni Teklif Talebi - ${serviceTitle}`,

      text: mailText,

      attachments,

      disableFileAccess: true,

      disableUrlAccess: true,
    });

    if (!info.accepted?.length) {
      throw new Error("SMTP sunucusu alıcıyı kabul etmedi.");
    }

    /* ========================================
       SUCCESS RESPONSE
    ======================================== */

    return NextResponse.json({
      success: true,

      message: "Talebiniz başarıyla gönderildi.",
    });
  } catch (error) {
    /* DO NOT LOG CUSTOMER DATA OR SMTP PASSWORD */

    console.error(
      "Contact API Error:",
      error?.code || error?.name || "UNKNOWN_ERROR",
    );

    return errorResponse(
      "Talebiniz gönderilemedi. Lütfen tekrar deneyin veya WhatsApp üzerinden bize ulaşın.",
      500,
    );
  }
}
