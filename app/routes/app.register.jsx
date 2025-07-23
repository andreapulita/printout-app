import { useActionData, Form } from "@remix-run/react";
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
import { TitleBar } from "@shopify/app-bridge-react";
import { authenticate } from "../shopify.server";
import { EXTERNAL_CONFIG } from "../config/external.js";

// Use configuration values
const EXTERNAL_SITE_URL = EXTERNAL_CONFIG.LOGIN_URL;
const EXTERNAL_API_URL = EXTERNAL_CONFIG.API_REGISTRATION_URL;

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
  const userToken = formData.get("userToken");
  
  try {
    const shopQuery = await admin.graphql(
      `#graphql
        query {
          shop {
            name
            email
            myshopifyDomain
            plan {
              displayName
            }
          }
        }
      `
    );
    
    const shopData = await shopQuery.json();
    
    const registrationData = {
      shopName: session.shop,
      myshopifyDomain: shopData.data.shop.myshopifyDomain,
      shopEmail: shopData.data.shop.email,
      shopDisplayName: shopData.data.shop.name,
      accessToken: session.accessToken, // This is a PERMANENT token
      scopes: session.scope, // Shows what permissions the token has
      timestamp: new Date().toISOString(),
      tokenType: "permanent",
    };

    const response = await fetch(EXTERNAL_API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "User-Agent": "Shopify-Integration-App/1.0",
        "Authorization": `Bearer ${userToken}`, // User token for authentication
      },
      body: JSON.stringify(registrationData),
      timeout: EXTERNAL_CONFIG.API_TIMEOUT || 30000,
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`Failed to register shop: ${response.status} ${response.statusText} - ${errorText}`);
    }

    const result = await response.json();
    
    return {
      success: true,
      message: "Shop successfully registered with external service! You can now manage orders through our platform.",
      data: result,
      tokenInfo: {
        type: "permanent",
        scopes: session.scope,
        expires: "Never (permanent token)"
      }
    };
  } catch (error) {
    console.error("Registration error:", error);
    return {
      success: false,
      message: `Registration failed: ${error.message}`,
    };
  }
};

export default function RegisterShop() {
  const actionData = useActionData();

  const handleExternalLogin = () => {
    window.open(EXTERNAL_SITE_URL, "_blank", "noopener,noreferrer");
  };

  return (
    <Page>
      <TitleBar title="Shop Registration" />
      <Layout>
        <Layout.Section>
          <Card>
            <BlockStack gap="500">
              <Text variant="headingLg" as="h1">
                Welcome to Shop Registration
              </Text>
              
              <Text variant="bodyMd">
                This app helps you register your Shopify shop with our external service 
                to enable order synchronization and management. Follow these steps:
              </Text>

              <BlockStack gap="300">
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
              </BlockStack>

              <BlockStack gap="300">
                <Text variant="headingMd" as="h2">
                  Step 2: Register Your Shop
                </Text>
                <Text variant="bodyMd">
                  After logging in to the external service, copy your user token and paste it below. 
                  Then click the Register Shop button to complete the integration.
                </Text>

                <Form method="post">
                  <BlockStack gap="300">
                    <div>
                      <Text variant="bodyMd" as="label" fontWeight="semibold">
                        User Token (from external service):
                      </Text>
                      <input
                        type="text"
                        name="userToken"
                        placeholder="Enter your token from the external service"
                        required
                        style={{
                          width: '100%',
                          padding: '8px 12px',
                          border: '1px solid #d1d5db',
                          borderRadius: '6px',
                          fontSize: '14px',
                          marginTop: '4px'
                        }}
                      />
                      <Text variant="bodySm" tone="subdued">
                        You can find this token in your external service dashboard after logging in.
                      </Text>
                    </div>
                    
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
