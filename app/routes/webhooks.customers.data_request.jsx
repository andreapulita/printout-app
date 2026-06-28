import { authenticate } from "../shopify.server";
import { forwardGdprWebhook } from "../utils/webhooks.server";

export const action = async ({ request }) => {
  const { payload, shop, topic } = await authenticate.webhook(request);

  console.log(`Received ${topic} webhook for ${shop}`);

  await forwardGdprWebhook({ payload, shop, topic });

  return new Response(null, { status: 200 });
};
