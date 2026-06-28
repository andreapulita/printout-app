import { redirect, Form, useLoaderData } from "react-router";
import { login } from "../../shopify.server";
import { Banner, BlockStack, Button, InlineStack, Text, TextField } from "@shopify/polaris";
import PublicAuthShell from "../../components/public-auth-shell.jsx";

export const loader = async ({ request }) => {
  const url = new URL(request.url);

  if (url.searchParams.get("shop")) {
    throw redirect(`/app?${url.searchParams.toString()}`);
  }

  return { showForm: Boolean(login) };
};

export default function App() {
  const { showForm } = useLoaderData();

  return (
    <PublicAuthShell
      eyebrow="Public install flow"
      title="Order Management Integration"
      description="Connect your Shopify store to the external ShipSystem platform for synchronized orders, clearer operations, and a controlled setup flow."
      metrics={[
        { value: "2 steps", label: "Login, then register your shop" },
        { value: "Secure", label: "Token-based shop handoff" },
        { value: "Real-time", label: "Order sync and management" },
      ]}
      panelTitle="Start installation"
      panelText="Enter the shop domain tied to the store you want to connect. After login, the registration flow continues from the same public path."
      panelFooter="You will be taken to the login screen first if the app needs your shop domain."
    >
      {showForm && (
        <Form method="post" action="/auth/login">
          <BlockStack gap="400">
            <TextField
              type="text"
              name="shop"
              label="Shop domain"
              helpText="example.myshopify.com"
              autoComplete="on"
            />
            <InlineStack align="start">
              <Button submit variant="primary" size="large">
                Install app
              </Button>
            </InlineStack>
          </BlockStack>
        </Form>
      )}

      <Banner tone="info" title="How it works">
        <BlockStack gap="200">
          <Text as="p" variant="bodyMd">
            Install the app, log in, register your shop, and then manage orders from both platforms.
          </Text>
        </BlockStack>
      </Banner>
    </PublicAuthShell>
  );
}
