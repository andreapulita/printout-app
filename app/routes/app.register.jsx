import { useEffect } from "react";
import { useActionData, Form, useNavigation  as useRemixNavigation  } from "@remix-run/react";
import {
  Page,
  Layout,
  Text,
  Card,
  Button,
  BlockStack,
  InlineStack,
  Banner,
} from "@shopify/polaris";
import { TitleBar, useAppBridge } from "@shopify/app-bridge-react";
import { authenticate } from "../shopify.server";
import { EXTERNAL_CONFIG } from "../config/external.js";
import crypto from "crypto";

// Use configuration values
const EXTERNAL_SITE_URL = EXTERNAL_CONFIG.LOGIN_URL;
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
  const formData = await request.formData();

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
      success: true,
      url: finalRedirectUrl, // Passiamo l'URL al client
      message: "Preparazione reindirizzamento...",
    };
  } catch (error) {
    console.error("Registration error:", error);
    return { success: false, message: `Registration failed: ${error.message}`, status: 500 };
  }
};

export default function RegisterShop() {
  const actionData = useActionData();
  const shopify = useAppBridge(); // Questo è l'oggetto App Bridge 4
  const remixNav = useRemixNavigation();
  const isSubmitting = remixNav.state === "submitting";

  useEffect(() => {
    // Verifichiamo se l'action ha restituito l'URL con successo
    if (actionData?.success && actionData?.url) {

      // LOGICA DI REINDIRIZZAMENTO APP BRIDGE 4
      try {
        if (shopify && shopify.navigation) {
          // Questo è il comando corretto in App Bridge 4 per aprire link esterni
          shopify.navigation.navigate(actionData.url, { target: "new" });
        } else {
          // Fallback se App Bridge non è ancora pronto o disponibile
          window.open(actionData.url, "_blank", "noopener,noreferrer");
        }
      } catch (error) {
        console.error("Errore durante la navigazione:", error);
        // Fallback di emergenza
        window.open(actionData.url, "_blank");
      }
    }
  }, [actionData, shopify]);

  const handleExternalLogin = () => {
    // Anche qui usiamo la navigazione sicura
    if (shopify && shopify.navigation) {
      shopify.navigation.navigate(EXTERNAL_SITE_URL, { target: "new" });
    } else {
      window.open(EXTERNAL_SITE_URL, "_blank");
    }
  };

  return (
    <Page>
      <TitleBar title="PrintOut Shop Registration" />
      <Layout>
        <Layout.Section>
          <Card>
            <BlockStack gap="500">
              <Text variant="headingLg" as="h1">
                Welcome to PrintOut Shop Registration
              </Text>

              <Text variant="bodyMd">
                This app helps you register your Shopify shop with our external service
                to enable order synchronization and management. Follow these steps:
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

                {actionData?.success === false && (
                  <Banner status="critical" title="Registration Failed">
                    <p>{actionData.message}</p>
                  </Banner>
                )}

                {actionData?.success === true && (
                  <Banner status="success" title="Registration Successful">
                    <BlockStack gap="200">
                      <Text variant="bodyMd">{actionData.message}</Text>
                      <Text variant="bodySm" tone="subdued">
                        Token Type: {actionData.tokenInfo?.type || "Permanent"} |
                        Permissions: {actionData.tokenInfo?.scopes || "Orders (Read/Write)"} |
                        Expires: {actionData.tokenInfo?.expires || "Never"}
                      </Text>
                    </BlockStack>
                  </Banner>
                )}
              </BlockStack>

              <BlockStack gap="300">
                <Text variant="headingMd" as="h2">
                  What happens next?
                </Text>
                <Text variant="bodyMd">
                  Once your shop is registered, our external service will be able to:
                </Text>
                <ul>
                  <li>Access your shop's order data</li>
                  <li>Synchronize order information</li>
                  <li>Provide additional order management features</li>
                </ul>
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
