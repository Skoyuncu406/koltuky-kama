
import Image from "next/image";
import { ImageIcon } from "lucide-react";


/* ========================================
   SERVICE VISUAL
======================================== */

export default function ServiceVisual({
  service,
  sizes = "(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 33vw",
}) {
  return (
    <div
      className="
        relative isolate

        aspect-[16/10] w-full

        overflow-hidden

        bg-[#dce4ed]
      "
    >

      {/* ========================================
          SERVICE IMAGE
      ======================================== */}

      {service.image ? (
        <Image
          src={service.image}
          alt={`Aras Temizlik - ${service.title}`}
          fill
          sizes={sizes}
          className="
            object-cover object-center

            transition-transform
            duration-1000

            ease-[cubic-bezier(0.22,1,0.36,1)]

            group-hover:scale-105

            motion-reduce:transform-none
          "
        />
      ) : (

        /* ========================================
           IMAGE PLACEHOLDER
        ======================================== */

        <div
          className="
            absolute inset-0

            flex flex-col

            items-center justify-center

            gap-3

            bg-linear-to-br

            from-[#d3dce7]
            via-[#eef2f6]
            to-[#b8c8d9]
          "
        >
          <ImageIcon
            size={34}
            strokeWidth={1}
            className="text-brand/40"
            aria-hidden="true"
          />

          <span
            className="
              px-5

              text-center

              text-[10px]
              font-medium

              uppercase
              tracking-[0.15em]

              text-brand/70
            "
          >
            {service.title}
          </span>
        </div>
      )}


      {/* ========================================
          IMAGE OVERLAY
      ======================================== */}

      <div
        aria-hidden="true"
        className="
          pointer-events-none

          absolute inset-0

          bg-linear-to-t

          from-brand-dark/15

          to-transparent
        "
      />

    </div>
  );
}
