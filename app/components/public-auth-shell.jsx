import { BlockStack, Box, InlineStack, Text } from "@shopify/polaris";
import styles from "./public-auth-shell.module.css";

export default function PublicAuthShell({
  eyebrow,
  title,
  description,
  metrics = [],
  panelTitle,
  panelText,
  panelFooter,
  children,
}) {
  return (
    <div className={styles.shell}>
      <div className={styles.inner}>
        <div className={styles.grid}>
          <section className={styles.hero} aria-label={title}>
            <BlockStack gap="400">
              <Text as="p" variant="bodySm" tone="subdued">
                {eyebrow}
              </Text>
              <Text as="h1" variant="heading2xl" className={styles.title}>
                {title}
              </Text>
              <Text as="p" variant="bodyLg" tone="subdued" className={styles.description}>
                {description}
              </Text>
              {metrics.length > 0 && (
                <div className={styles.metrics}>
                  {metrics.map((metric) => (
                    <div key={metric.label} className={styles.metric}>
                      <span className={styles.metricValue}>{metric.value}</span>
                      <span className={styles.metricLabel}>{metric.label}</span>
                    </div>
                  ))}
                </div>
              )}
            </BlockStack>
          </section>

          <aside className={styles.panel}>
            <Box className={styles.panelInner}>
              <BlockStack gap="400">
                <div className={styles.stack}>
                  <Text as="h2" variant="headingLg" className={styles.panelTitle}>
                    {panelTitle}
                  </Text>
                  <Text as="p" variant="bodyMd" className={styles.panelText}>
                    {panelText}
                  </Text>
                </div>
                {children}
                {panelFooter ? (
                  <Text as="p" variant="bodySm" tone="subdued">
                    {panelFooter}
                  </Text>
                ) : null}
              </BlockStack>
            </Box>
          </aside>
        </div>
      </div>
    </div>
  );
}