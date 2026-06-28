import { useEffect } from "react";
import { useActionData, Form } from "react-router";
import {
  Page,
  Layout,
  Text,
  Card,
  Button,
  BlockStack,
  InlineStack,
  Banner,
  List,
} from "@shopify/polaris";
import { authenticate } from "../shopify.server";
import { EXTERNAL_CONFIG } from "../config/external.js";
import crypto from "crypto";

// Use configuration values
const EXTERNAL_API_URL = EXTERNAL_CONFIG.API_REGISTRATION_URL;

export const encryptShopifyData = (payload, apiSecret) => {
  const key = crypto.createHash('sha256').update(apiSecret).digest();
  const iv = crypto.randomBytes(16);
  const cipher = crypto.createCipheriv('aes-256-cbc', key, iv);
  let encrypted = cipher.update(JSON.stringify(payload), 'utf8', 'base64');
  encrypted += cipher.final('base64');
  const combined = Buffer.concat([iv, Buffer.from(encrypted, 'base64')]);
  return combined.toString('base64').replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/g, '');
}

export const loader = async ({ request }) => {
  const { session } = await authenticate.admin(request);

  return {
    shop: session.shop,
    accessToken: session.accessToken,
  };
};

export const action = async ({ request }) => {
  const { session, admin } = await authenticate.admin(request);

  try {
    const shopQuery = await admin.graphql(
      `#graphql
        query {
          shop {
            name
            email
            myshopifyDomain
          }
        }
      `
    );

    const shopData = await shopQuery.json();
    const registrationData = {
      shopName: session.shop,
      ecommerceurl: shopData.data.shop.myshopifyDomain,
      shopEmail: shopData.data.shop.email,
      alias: shopData.data.shop.name,
      token: session.accessToken,
      scopes: session.scope,
      platform: "Shopify",
      timestamp: new Date().toISOString(),
    };

    // Generazione del pacchetto criptato
    const encryptedPackage = encryptShopifyData(
      registrationData,
      process.env.SHOPIFY_API_SECRET
    );

    // COSTRUIAMO L'URL FINALE
    const finalRedirectUrl = `${EXTERNAL_API_URL}?data=${encryptedPackage}`;

    return {
      success: false,
      status: "in_progress",
      url: finalRedirectUrl, // Passiamo l'URL al client
      message: "Registration in progress. Continue the external setup to complete it.",
    };
  } catch (error) {
    console.error("Registration error:", error);
    return { success: false, message: `Registration failed: ${error.message}`, status: 500 };
  }
};

export default function RegisterShop() {
  const actionData = useActionData();

  const registrationStatus = actionData?.status === "in_progress"
    ? "in_progress"
    : actionData?.success
      ? "completed"
      : null;

  useEffect(() => {
    if (actionData?.url) {
      window.open(actionData.url, "_blank", "noopener,noreferrer");
    }
  }, [actionData]);

  return (
    <Page title="ShipSystem" subtitle="Register your store to sync orders">
      <Layout>
        <Layout.Section>
          <Banner title="Registration flow" tone="info">
            Keep this page open while your store is registered with ShipSystem.
          </Banner>
          <Card>
            <BlockStack gap="500">
              <Text variant="headingLg" as="h1">
                Welcome to ShipSystem Shop Registration
              </Text>

              <Text variant="bodyMd">
                This app helps you register your Shopify shop with ShipSystem to
                enable order synchronization and management. Follow these steps:
              </Text>

              {/* <BlockStack gap="300">
                <Text variant="headingMd" as="h2">
                  Step 1: Login to External Service
                </Text>
                <Text variant="bodyMd">
                  First, you need to login or create an account on our external platform.
                  Click the button below to open the login page in a new tab.
                </Text>

                <InlineStack>
                  <Button
                    variant="primary"
                    onClick={handleExternalLogin}
                    accessibilityLabel="Open external login page"
                  >
                    Login to External Service
                  </Button>
                </InlineStack>
              </BlockStack> */}

              <BlockStack gap="300">
                <Text variant="headingMd" as="h2">
                  Register Your Shop
                </Text>
                <Text variant="bodyMd">
                  Click the Register Shop button to complete the integration.
                </Text>

                <Form method="post">
                  <BlockStack gap="300">
                    <InlineStack>
                      <Button
                        variant="primary"
                        submit
                        accessibilityLabel="Register shop with external service"
                      >
                        Register Shop
                      </Button>
                    </InlineStack>
                  </BlockStack>
                </Form>

                {actionData?.success === false && actionData?.status !== "in_progress" && (
                  <Banner status="critical" title="Registration Failed">
                    <p>{actionData.message}</p>
                  </Banner>
                )}

                {registrationStatus === "in_progress" && (
                  <Banner status="warning" title="Registration in progress">
                    <BlockStack gap="200">
                      <Text variant="bodyMd">{actionData.message}</Text>
                      <Text variant="bodySm" tone="subdued">
                        Finish the external setup in the new tab to complete the registration.
                      </Text>
                    </BlockStack>
                  </Banner>
                )}

                {registrationStatus === "completed" && (
                  <Banner status="success" title="Registration successful">
                    <BlockStack gap="200">
                      <Text variant="bodyMd">{actionData.message}</Text>
                    </BlockStack>
                  </Banner>
                )}
              </BlockStack>

              <BlockStack gap="300">
                <Text variant="headingMd" as="h2">
                  What happens next?
                </Text>
                <Text variant="bodyMd">
                  Once your shop is registered, ShipSystem will be able to:
                </Text>
                <List>
                  <List.Item>Access your shop's order data</List.Item>
                  <List.Item>Synchronize order information</List.Item>
                  <List.Item>Provide additional order management features</List.Item>
                </List>
                <Text variant="bodyMd" tone="subdued">
                  Your shop data is handled securely and only used for the purposes
                  you've authorized.
                </Text>
              </BlockStack>
            </BlockStack>
          </Card>
        </Layout.Section>
      </Layout>
    </Page>
  );
}
