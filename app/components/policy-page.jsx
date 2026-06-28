import { Link, useLocation } from "react-router";
import styles from "./policy-page.module.css";

const toneClassMap = {
  blue: styles.toneBlue,
  amber: styles.toneAmber,
  green: styles.toneGreen,
};

const eyebrowClassMap = {
  blue: styles.eyebrowBlue,
  amber: styles.eyebrowAmber,
  green: styles.eyebrowGreen,
};

export default function PolicyPage({
  content,
  footerLinks = [],
  embedded = false,
}) {
  const location = useLocation();
  const wrapperClassName = embedded
    ? `${styles.embeddedPage} ${styles.embeddedTone}`
    : `${styles.page} ${toneClassMap[content.tone] || styles.toneBlue}`;
  const cardClassName = embedded ? `${styles.card} ${styles.embeddedCard}` : styles.card;
  const resolveLink = (to) => {
    if (embedded && to.startsWith("/app") && location.search) {
      return `${to}${location.search}`;
    }

    return to;
  };

  return (
    <main className={wrapperClassName}>
      <div className={cardClassName}>
        <p className={`${styles.eyebrow} ${eyebrowClassMap[content.tone] || styles.eyebrowBlue}`}>
          {content.eyebrow}
        </p>
        <h1 className={styles.title}>{content.title}</h1>
        <p className={styles.intro}>{content.intro}</p>

        {content.sections.map((section) => (
          <section key={section.heading} className={styles.section}>
            <h2 className={styles.sectionTitle}>{section.heading}</h2>
            {section.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            {section.items ? (
              <ul className={styles.list}>
                {section.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            ) : null}
          </section>
        ))}

        {footerLinks.length > 0 ? (
          <div className={styles.footerLinks}>
            {footerLinks.map((link) => (
              <Link key={link.to} to={resolveLink(link.to)}>
                {link.label}
              </Link>
            ))}
          </div>
        ) : null}
      </div>
    </main>
  );
}