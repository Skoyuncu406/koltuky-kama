
import Image from "next/image";
import { ImageIcon } from "lucide-react";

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
        /* TEMPORARY IMAGE PLACEHOLDER */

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
              px-5 text-center
              text-[10px] font-medium
              uppercase tracking-[0.15em]
              text-brand/70
            "
          >
            {service.title}
          </span>
        </div>
      )}

      {/* IMAGE OVERLAY */}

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

      {/* SERVICE NUMBER */}

      <div
        className="
          absolute left-4 top-4
          flex items-center justify-center
          bg-[#f5f7fa]/85
          px-3 py-2
          text-[11px] font-medium
          tracking-widest text-brand
          backdrop-blur-md
        "
      >
        {String(service.id).padStart(2, "0")}
      </div>
    </div>
  );
}
