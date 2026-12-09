
import { MoveHorizontal } from "lucide-react";

import BeforeAfterSlider from "./BeforeAfterSlider";


/* ========================================
   WORKS GALLERY
======================================== */

export default function WorksGallery({
  items = [],
}) {
  return (
    <div
      className="
        grid grid-cols-1

        gap-x-7 gap-y-10

        md:grid-cols-2
        md:gap-y-12

        lg:grid-cols-3

        xl:gap-x-10
        xl:gap-y-14
      "
    >
      {items.map((work) => (
        <article
          key={work.id}
          data-work-item
          className="min-w-0"
        >

          {/* ========================================
              BEFORE & AFTER SLIDER
          ======================================== */}

          <BeforeAfterSlider work={work} />


          {/* ========================================
              WORK CONTENT
          ======================================== */}

          <div className="pt-5">

            {/* CATEGORY */}

            <div
              className="
                mb-3

                text-[10px]
                font-medium

                uppercase
                tracking-[0.14em]

                text-brand
              "
            >
              {work.category}
            </div>


            {/* ========================================
                WORK TITLE
            ======================================== */}

            <h3
              className="
                font-heading

                text-[22px]
                font-semibold

                leading-[1.25]
                tracking-[-0.045em]

                text-brand-dark

                xl:text-[27px]
              "
            >
              {work.title}
            </h3>


            {/* ========================================
                WORK DESCRIPTION
            ======================================== */}

            <p
              className="
                mt-3

                text-[13px]

                leading-[1.75]

                text-[#526478]

                xl:text-[14px]
              "
            >
              {work.description}
            </p>


            {/* ========================================
                SLIDER INSTRUCTION
            ======================================== */}

            <div
              className="
                mt-5

                flex items-center gap-3

                border-t border-brand/15

                pt-4

                text-[11px]
                font-medium

                text-brand
              "
            >
              <MoveHorizontal
                size={19}
                strokeWidth={1.5}
                aria-hidden="true"

                className="shrink-0"
              />

              <span>
                Sürükleyin ve farkı keşfedin.
              </span>
            </div>

          </div>
        </article>
      ))}
    </div>
  );
}
