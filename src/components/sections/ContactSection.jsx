"use client";

import {
  useEffect,
  useRef,
  useState,
} from "react";

import Image from "next/image";

import {
  Phone,
  Mail,
  MapPin,
  ArrowUpRight,
  UploadCloud,
  ImageIcon,
  ChevronDown,
  Send,
  X,
  LoaderCircle,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";

import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import {
  company,
  whatsappLink,
} from "@/data/company";

import { services } from "@/data/services";

import {
  contact,
  uploadConfig,
} from "@/data/contact";

import styles from "./ContactSection.module.css";

gsap.registerPlugin(useGSAP, ScrollTrigger);


/* ========================================
   WHATSAPP ICON
======================================== */

function WhatsAppIcon({ size = 22 }) {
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
   TIKTOK ICON
======================================== */

function TikTokIcon({ size = 20 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.9 2.9 0 1 1-2-2.75V9.4a6.35 6.35 0 1 0 5.45 6.27V8.76a8.27 8.27 0 0 0 4.84 1.55V6.86c-.36 0-.72-.06-1.07-.17Z" />
    </svg>
  );
}


/* ========================================
   INSTAGRAM ICON
======================================== */

function InstagramIcon({ size = 20 }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect
        x="2.5"
        y="2.5"
        width="19"
        height="19"
        rx="5"
      />

      <circle
        cx="12"
        cy="12"
        r="4.2"
      />

      <circle
        cx="17.8"
        cy="6.3"
        r="1"
        fill="currentColor"
        stroke="none"
      />
    </svg>
  );
}


/* ========================================
   FACEBOOK ICON
======================================== */

function FacebookIcon({ size = 20 }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M14 22v-9h3l.5-4H14V6.5C14 5.3 14.3 5 15.7 5H18V1.4C17.6 1.3 16.3 1 14.8 1 11.4 1 9 3 9 6.7V9H6v4h3v9h5Z" />
    </svg>
  );
}


/* ========================================
   YOUTUBE ICON
======================================== */

function YouTubeIcon({ size = 20 }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31.2 31.2 0 0 0 0 12a31.2 31.2 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31.2 31.2 0 0 0 24 12a31.2 31.2 0 0 0-.5-5.8ZM9.6 15.6V8.4L15.8 12l-6.2 3.6Z" />
    </svg>
  );
}



/* ========================================
   CONTACT INFORMATION ITEM
======================================== */

function ContactItem({
  icon: Icon,
  label,
  value,
  href,
  external = false,
}) {
  if (!value) return null;

  return (
    <a
      href={href}
      target={external ? "_blank" : undefined}
      rel={
        external
          ? "noopener noreferrer"
          : undefined
      }
      className={styles.contactItem}
    >
      <span className={styles.contactIcon}>
        <Icon size={21} strokeWidth={1.6} />
      </span>

      <span className={styles.contactText}>
        <span className={styles.contactLabel}>
          {label}
        </span>

        <span className={styles.contactValue}>
          {value}
        </span>
      </span>

      <ArrowUpRight
        size={18}
        strokeWidth={1.5}
        aria-hidden="true"
        className={styles.contactArrow}
      />
    </a>
  );
}


/* ========================================
   UPLOADED IMAGE PREVIEW
======================================== */

function FilePreview({
  file,
  onRemove,
  disabled,
}) {
  const [preview, setPreview] = useState("");

  useEffect(() => {
    const url = URL.createObjectURL(file);

    setPreview(url);

    return () => {
      URL.revokeObjectURL(url);
    };
  }, [file]);

  return (
    <div className={styles.filePreview}>
      <div className={styles.fileThumbnail}>
        {preview && (
          <Image
            src={preview}
            alt="Yüklenen fotoğraf ön izlemesi"
            fill
            sizes="60px"
            unoptimized
            className={styles.previewImage}
          />
        )}
      </div>

      <div className={styles.fileDetails}>
        <span
          className={styles.fileName}
          title={file.name}
        >
          {file.name}
        </span>

        <small>
          {(file.size / 1024).toFixed(0)} KB
        </small>
      </div>

      <button
        type="button"
        disabled={disabled}
        onClick={onRemove}
        aria-label={`${file.name} fotoğrafını kaldır`}
        className={styles.removeFile}
      >
        <X size={17} strokeWidth={1.8} />
      </button>
    </div>
  );
}


/* ========================================
   CONTACT SECTION
======================================== */

export default function ContactSection() {
  const sectionRef = useRef(null);
  const fileInputRef = useRef(null);
  const submitLock = useRef(false);

  const [files, setFiles] = useState([]);
  const [dragging, setDragging] = useState(false);
  const [sending, setSending] = useState(false);

  const [status, setStatus] = useState({
    type: "",
    message: "",
  });

  const socialLinks = [
    {
      name: "Instagram",
      href: contact.instagram,
      icon: InstagramIcon,
    },
    {
      name: "Facebook",
      href: contact.facebook,
      icon: FacebookIcon,
    },
    {
      name: "TikTok",
      href: contact.tiktok,
      icon: TikTokIcon,
    },
    {
      name: "YouTube",
      href: contact.youtube,
      icon: YouTubeIcon,
    },
  ].filter((item) => item.href);

  const email = contact.email || company.email;


  /* ========================================
     GSAP SCROLL ANIMATIONS
  ======================================== */

  useGSAP(
    () => {
      const media = gsap.matchMedia();

      media.add(
        "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
        () => {
          gsap.from(
            "[data-contact-header]",
            {
              opacity: 0,
              y: 25,
              duration: 0.9,
              ease: "power3.out",

              scrollTrigger: {
                trigger: sectionRef.current,
                start: "top 82%",
                once: true,
              },
            }
          );

          gsap.from(
            "[data-contact-column]",
            {
              opacity: 0,
              y: 25,
              duration: 0.85,
              stagger: 0.15,
              ease: "power3.out",

              scrollTrigger: {
                trigger:
                  sectionRef.current.querySelector(
                    "[data-contact-column]"
                  ),
                start: "top 90%",
                once: true,
              },
            }
          );
        }
      );

      return () => media.revert();
    },
    { scope: sectionRef }
  );


  /* ========================================
     IMAGE FILE VALIDATION
  ======================================== */

  function addFiles(fileList) {
    if (sending) return;

    const selected = Array.from(fileList || []);

    if (!selected.length) return;

    const combined = [...files];

    for (const file of selected) {
      const exists = combined.some(
        (item) =>
          item.name === file.name &&
          item.size === file.size &&
          item.lastModified === file.lastModified
      );

      if (!exists) {
        combined.push(file);
      }
    }

    if (combined.length > uploadConfig.maxFiles) {
      setStatus({
        type: "error",
        message:
          "En fazla 3 fotoğraf ekleyebilirsiniz.",
      });

      return;
    }

    const invalidFile = combined.some(
      (file) =>
        !uploadConfig.allowedTypes.includes(
          file.type
        ) || file.size === 0
    );

    if (invalidFile) {
      setStatus({
        type: "error",
        message:
          "Yalnızca geçerli JPG, PNG ve WebP fotoğrafları yükleyebilirsiniz.",
      });

      return;
    }

    const totalSize = combined.reduce(
      (total, file) => total + file.size,
      0
    );

    if (totalSize > uploadConfig.maxTotalSize) {
      setStatus({
        type: "error",
        message:
          "Fotoğrafların toplam boyutu 3 MB sınırını aşmamalıdır.",
      });

      return;
    }

    setFiles(combined);

    setStatus({
      type: "",
      message: "",
    });
  }


  /* ========================================
     FILE REMOVAL
  ======================================== */

  function removeFile(index) {
    if (sending) return;

    setFiles((previous) =>
      previous.filter((_, i) => i !== index)
    );

    setStatus({
      type: "",
      message: "",
    });
  }


  /* ========================================
     DRAG & DROP
  ======================================== */

  function handleDrop(event) {
    event.preventDefault();

    setDragging(false);

    if (!sending) {
      addFiles(event.dataTransfer.files);
    }
  }


  /* ========================================
     SEND CONTACT FORM
  ======================================== */

  async function handleSubmit(event) {
    event.preventDefault();

    if (submitLock.current) return;

    const form = event.currentTarget;

    const formData = new FormData(form);

    files.forEach((file) => {
      formData.append("images", file);
    });

    submitLock.current = true;

    setSending(true);

    setStatus({
      type: "",
      message: "",
    });

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        body: formData,
      });

      const result = await response
        .json()
        .catch(() => null);

      if (!response.ok) {
        throw new Error(
          result?.message ||
            (response.status === 413
              ? "Yüklenen fotoğrafların boyutu çok büyük."
              : "Talebiniz gönderilemedi. Lütfen tekrar deneyin.")
        );
      }

      if (!result?.success) {
        throw new Error(
          "Gönderim doğrulanamadı. Lütfen bizimle iletişime geçin."
        );
      }

      form.reset();

      setFiles([]);

      setStatus({
        type: "success",
        message:
          "Talebiniz başarıyla gönderildi. En kısa sürede sizinle iletişime geçeceğiz.",
      });
    } catch (error) {
      setStatus({
        type: "error",
        message:
          error.message ||
          "Bir hata oluştu. Lütfen tekrar deneyin.",
      });
    } finally {
      submitLock.current = false;

      setSending(false);
    }
  }


  /* ========================================
     RENDER
  ======================================== */

  return (
    <section
      ref={sectionRef}
      id="iletisim"
      aria-labelledby="contact-title"
      className={styles.section}
    >
      <div className="site-container">

        {/* SECTION HEADER */}

        <div
          data-contact-header
          className={styles.header}
        >
          <div className={styles.eyebrow}>
            <span />

            BİZİMLE İLETİŞİME GEÇİN
          </div>

          <h2
            id="contact-title"
            className={styles.title}
          >
            Temizlik için ilk adımı

            <span>birlikte atalım.</span>
          </h2>

          <p className={styles.description}>
            İhtiyacınızı bize anlatın, yaşam
            alanlarınıza uygun temizlik hizmetini
            birlikte belirleyelim.
          </p>
        </div>


        {/* CONTACT GRID */}

        <div className={styles.layout}>

          {/* ========================================
              LEFT - CONTACT INFORMATION
          ======================================== */}

          <div
            data-contact-column
            className={styles.information}
          >
            <h3 className={styles.columnTitle}>
              Size nasıl yardımcı olabiliriz?
            </h3>

            <p className={styles.columnDescription}>
              Hizmetlerimiz hakkında bilgi almak,
              fiyat teklifi istemek veya temizlik
              talebi oluşturmak için bize ulaşın.
            </p>

            <div className={styles.contactList}>
              <ContactItem
                icon={Phone}
                label="Bizi Arayın"
                value={company.phone}
                href={company.phoneHref}
              />

              <ContactItem
                icon={WhatsAppIcon}
                label="WhatsApp"
                value="Hemen teklif alın"
                href={whatsappLink}
                external
              />

              <ContactItem
                icon={Mail}
                label="E-posta Adresimiz"
                value={email}
                href={`mailto:${email}`}
              />

              <ContactItem
                icon={MapPin}
                label="Adresimiz · Yol Tarifi"
                value={company.address}
                href={contact.mapsUrl}
                external
              />
            </div>


            {/* SOCIAL MEDIA */}

            {socialLinks.length > 0 && (
              <div className={styles.socialArea}>
                <p className={styles.socialTitle}>
                  Sosyal medyada bizi takip edin.
                </p>

                <div className={styles.socialLinks}>
                  {socialLinks.map((item) => {
                    const Icon = item.icon;

                    return (
                      <a
                        key={item.name}
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={item.name}
                        title={item.name}
                        className={styles.socialLink}
                      >
                        <Icon
                          size={20}
                          strokeWidth={1.6}
                          aria-hidden="true"
                        />
                      </a>
                    );
                  })}
                </div>
              </div>
            )}


            {/* BRAND SIGNATURE */}

            <div className={styles.signature}>
              <span>aras</span>
              <small>TEMİZLİK</small>
            </div>

            <p className={styles.signatureText}>
              Yaşam alanlarınıza hak ettiği özen.
            </p>
          </div>


          {/* ========================================
              RIGHT - CONTACT FORM
          ======================================== */}

          <div
            data-contact-column
            className={styles.formArea}
          >
            <div className={styles.formHeader}>
              <div className={styles.formEyebrow}>
                ONLINE TEKLİF TALEBİ
              </div>

              <h3 className={styles.columnTitle}>
                Teklif talebi oluşturun.
              </h3>

              <p className={styles.columnDescription}>
                Bilgilerinizi ve varsa temizlenmesini
                istediğiniz eşyaların fotoğraflarını
                bizimle paylaşın.
              </p>
            </div>

            <form
              onSubmit={handleSubmit}
              className={styles.form}
              aria-busy={sending}
            >
              <fieldset
                disabled={sending}
                className={styles.fields}
              >

                {/* NAME AND PHONE */}

                <div className={styles.formRow}>
                  <label className={styles.field}>
                    <span>Adınız ve Soyadınız *</span>

                    <input
                      name="name"
                      type="text"
                      autoComplete="name"
                      placeholder="Ad Soyad"
                      minLength={2}
                      maxLength={100}
                      required
                    />
                  </label>

                  <label className={styles.field}>
                    <span>Telefon Numaranız *</span>

                    <input
                      name="phone"
                      type="tel"
                      inputMode="tel"
                      autoComplete="tel"
                      placeholder="05XX XXX XX XX"
                      maxLength={25}
                      required
                    />
                  </label>
                </div>


                {/* EMAIL */}

                <label className={styles.field}>
                  <span>E-posta Adresiniz *</span>

                  <input
                    name="email"
                    type="email"
                    autoComplete="email"
                    placeholder="ornek@email.com"
                    maxLength={254}
                    required
                  />
                </label>


                {/* SERVICE SELECTION */}

                <label className={styles.field}>
                  <span>İlgilendiğiniz Hizmet *</span>

                  <span className={styles.selectWrapper}>
                    <select
                      name="service"
                      defaultValue=""
                      required
                    >
                      <option value="" disabled>
                        Hizmet seçiniz
                      </option>

                      {services.map((service) => (
                        <option
                          key={service.id}
                          value={service.slug}
                        >
                          {service.title}
                        </option>
                      ))}

                      <option value="diger">
                        Diğer / Birden fazla hizmet
                      </option>
                    </select>

                    <ChevronDown
                      size={18}
                      strokeWidth={1.5}
                      aria-hidden="true"
                      className={styles.selectIcon}
                    />
                  </span>
                </label>


                {/* MESSAGE */}

                <label className={styles.field}>
                  <span>Mesajınız *</span>

                  <textarea
                    name="message"
                    rows={4}
                    minLength={10}
                    maxLength={2000}
                    placeholder="Temizlik ihtiyacınızı, eşya sayısını ve bulunduğunuz ilçeyi bize anlatabilirsiniz..."
                    required
                  />
                </label>


                {/* FILE UPLOAD */}

                <div className={styles.uploadArea}>
                  <p className={styles.fieldLabel}>
                    Fotoğraf Ekle
                    <small> (İsteğe bağlı)</small>
                  </p>

                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/jpeg,image/png,image/webp"
                    multiple
                    hidden
                    onChange={(event) => {
                      addFiles(event.target.files);

                      event.target.value = "";
                    }}
                  />

                  <button
                    type="button"
                    onClick={() =>
                      fileInputRef.current?.click()
                    }
                    onDragOver={(event) => {
                      event.preventDefault();
                      setDragging(true);
                    }}
                    onDragLeave={() =>
                      setDragging(false)
                    }
                    onDrop={handleDrop}
                    className={`
                      ${styles.dropzone}
                      ${dragging ? styles.dragging : ""}
                    `}
                  >
                    <UploadCloud
                      size={30}
                      strokeWidth={1.4}
                      aria-hidden="true"
                    />

                    <strong>
                      Fotoğraflarınızı ekleyin
                    </strong>

                    <span>
                      Dosya seçin veya buraya sürükleyin.
                    </span>

                    <small>
                      JPG, PNG, WebP · En fazla 3 fotoğraf
                      · Toplam 3 MB
                    </small>
                  </button>


                  {/* FILE PREVIEWS */}

                  {files.length > 0 && (
                    <div className={styles.fileList}>
                      {files.map((file, index) => (
                        <FilePreview
                          key={`${file.name}-${file.lastModified}-${file.size}`}
                          file={file}
                          disabled={sending}
                          onRemove={() =>
                            removeFile(index)
                          }
                        />
                      ))}

                      <div className={styles.fileCount}>
                        <ImageIcon
                          size={15}
                          aria-hidden="true"
                        />

                        {files.length} / 3 fotoğraf ·{" "}

                        {(
                          files.reduce(
                            (total, file) =>
                              total + file.size,
                            0
                          ) /
                          (1024 * 1024)
                        ).toFixed(2)}{" "}

                        MB
                      </div>
                    </div>
                  )}
                </div>


                {/* SPAM HONEYPOT */}

                <div
                  className={styles.honeypot}
                  aria-hidden="true"
                >
                  <label>
                    Bu alanı boş bırakın

                    <input
                      name="website"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                    />
                  </label>
                </div>


                {/* PRIVACY INFORMATION */}

{/* ========================================
    PRIVACY INFORMATION
======================================== */}

<p className={styles.privacyText}>
  Paylaştığınız bilgiler ve fotoğraflar
  teklif talebinizin değerlendirilmesi
  ve sizinle iletişim kurulması amacıyla
  gönderilir. Lütfen kişisel belge veya
  gereksiz hassas bilgiler içeren
  fotoğraflar yüklemeyin.

  {" "}

  Kişisel verilerinizin işlenmesi hakkında
  detaylı bilgi için

  {" "}

  <a
    href="/kvkk"
    target="_blank"
    rel="noopener noreferrer"
    className="
      font-semibold

      text-brand

      underline
      underline-offset-4

      transition-colors duration-300

      hover:text-brand-dark
    "
  >
    KVKK Aydınlatma Metni
  </a>

  {" "}

  sayfamızı inceleyebilirsiniz.
</p>



                {/* SUBMIT BUTTON */}

                <button
                  type="submit"
                  className={`premium-button ${styles.submitButton}`}
                >
                  <span>
                    {sending
                      ? "Talebiniz gönderiliyor..."
                      : "Talebimi Gönder"}
                  </span>

                  {sending ? (
                    <LoaderCircle
                      size={20}
                      className={styles.spinner}
                      aria-hidden="true"
                    />
                  ) : (
                    <Send
                      size={19}
                      strokeWidth={1.6}
                      aria-hidden="true"
                    />
                  )}
                </button>
              </fieldset>


              {/* FORM STATUS */}

              {status.message && (
                <div
                  role={
                    status.type === "error"
                      ? "alert"
                      : "status"
                  }
                  className={`
                    ${styles.status}
                    ${
                      status.type === "success"
                        ? styles.success
                        : styles.error
                    }
                  `}
                >
                  {status.type === "success" ? (
                    <CheckCircle2 size={21} />
                  ) : (
                    <AlertCircle size={21} />
                  )}

                  <span>{status.message}</span>
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
