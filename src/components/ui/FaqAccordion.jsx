
import styles from "./FaqAccordion.module.css";


/* ========================================
   REUSABLE FAQ ACCORDION
======================================== */

export default function FaqAccordion({
  items = [],
  groupName = "faq",
  startIndex = 0,
  defaultOpen = false,
}) {
  return (
    <div className={styles.accordion}>

      {items.map((item, index) => (
        <details
          key={item.id}
          name={groupName}
          className={styles.item}
          open={defaultOpen && index === 0}
        >

          {/* ========================================
              QUESTION
          ======================================== */}

          <summary className={styles.question}>

            <span
              className={styles.number}
              aria-hidden="true"
            >
              {String(
                startIndex + index + 1
              ).padStart(2, "0")}
            </span>

            <span className={styles.questionText}>
              {item.question}
            </span>


            {/* PLUS / MINUS ICON */}

            <span
              className={styles.icon}
              aria-hidden="true"
            >
              <span className={styles.horizontal} />
              <span className={styles.vertical} />
            </span>

          </summary>


          {/* ========================================
              ANSWER
          ======================================== */}

          <div className={styles.answer}>
            <p>
              {item.answer}
            </p>
          </div>

        </details>
      ))}

    </div>
  );
}
