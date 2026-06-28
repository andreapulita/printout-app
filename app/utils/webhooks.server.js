import { EXTERNAL_CONFIG } from "../config/external.js";

const webhookPaths = {
  "customers/data_request": "/webhooks/Shopify/gdpr/customers_data_request/customers_data_request",
  "customers/redact": "/webhooks/Shopify/gdpr/customers_redact/customers_redact",
  "shop/redact": "/webhooks/Shopify/gdpr/shop_redact/shop_redact",
};

export async function forwardGdprWebhook({ payload, shop, topic }) {
  const webhookPath = webhookPaths[topic];

  if (!webhookPath) {
    throw new Error(`Unsupported GDPR webhook topic: ${topic}`);
  }

  const response = await fetch(`${EXTERNAL_CONFIG.WEBHOOKS_BASE_URL}${webhookPath}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "X-Shopify-Shop-Domain": shop,
    },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    const body = await response.text();
    throw new Error(`External webhook call failed for ${topic}: ${response.status} ${body}`);
  }

  return response;
}