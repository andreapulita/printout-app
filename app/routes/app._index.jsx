import { Link } from "@remix-run/react";
import {
  Page,
  Layout,
  Text,
  Card,
  Button,
  BlockStack,
  InlineStack,
} from "@shopify/polaris";
import { TitleBar } from "@shopify/app-bridge-react";
import { authenticate } from "../shopify.server";

export const loader = async ({ request }) => {
  const { session } = await authenticate.admin(request);

  return {
    shop: session.shop,
  };
};

export default function Index() {
  return (
    <Page>
      <TitleBar title="PrintOut Integration App" />
      <Layout>
        <Layout.Section>
          <Card>
            <BlockStack gap="500">
              <Text variant="headingLg" as="h1">
                Welcome to PrintOut Integration App
              </Text>

              <Text variant="bodyMd">
                This app helps you connect your Shopify shop with our external service
                for advanced order management and synchronization capabilities.
              </Text>

              <BlockStack gap="300">
                <Text variant="headingMd" as="h2">
                  Getting Started
                </Text>
                <Text variant="bodyMd">
                  To begin using this integration, you need to register your shop
                  with our external service. This will enable:
                </Text>
                <ul>
                  <li>Order synchronization</li>
                  <li>Advanced reporting features</li>
                  <li>Custom order management tools</li>
                </ul>
              </BlockStack>

              <InlineStack>
                <Link to="/app/register">
                  <Button variant="primary" size="large">
                    Start Registration Process
                  </Button>
                </Link>
              </InlineStack>

              <Text variant="bodyMd" tone="subdued">
                The registration process is quick and secure. Your shop data
                will be handled according to our privacy policy.
              </Text>
            </BlockStack>
          </Card>
        </Layout.Section>
      </Layout>
    </Page>
  );
}
