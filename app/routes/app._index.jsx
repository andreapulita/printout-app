import { Link, useLocation } from "react-router";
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

export const loader = async ({ request }) => {
  const { session } = await authenticate.admin(request);

  return {
    shop: session.shop,
  };
};

export default function Index() {
  const location = useLocation();
  const registerPath = location.search ? `/app/register${location.search}` : "/app/register";
  const privacyPath = location.search ? `/app/privacy${location.search}` : "/app/privacy";
  const cookiePath = location.search ? `/app/cookie${location.search}` : "/app/cookie";
  const termsPath = location.search ? `/app/terms${location.search}` : "/app/terms";

  return (
    <Page title="ShipSystem" subtitle="Shopify order synchronization">
      <Layout>
        <Layout.Section>
          <Banner title="Connected app setup" tone="info">
            ShipSystem connects your Shopify store to an external order management platform.
          </Banner>
          <Card>
            <BlockStack gap="500">
              <Text variant="headingLg" as="h1">
                Welcome to ShipSystem Integration
              </Text>

              <Text variant="bodyMd">
                This app helps you connect your Shopify shop with ShipSystem for
                order synchronization and operational management.
              </Text>

              <BlockStack gap="300">
                <Text variant="headingMd" as="h2">
                  Getting Started
                </Text>
                <Text variant="bodyMd">
                  To begin using this integration, you need to register your shop
                  with ShipSystem. This will enable:
                </Text>
                <List>
                  <List.Item>Order synchronization</List.Item>
                  <List.Item>Advanced reporting features</List.Item>
                  <List.Item>Custom order management tools</List.Item>
                </List>
              </BlockStack>

              <InlineStack>
                <Link to={registerPath}>
                  <Button variant="primary" size="large">
                    Start Registration Process
                  </Button>
                </Link>
              </InlineStack>

              <Text variant="bodyMd" tone="subdued">
                The registration process is quick and secure. Your shop data
                will be handled according to our privacy policy.
              </Text>

              <InlineStack gap="400">
                <Link to={privacyPath}>Privacy Policy</Link>
                <Link to={cookiePath}>Cookie Policy</Link>
                <Link to={termsPath}>Terms of Service</Link>
              </InlineStack>
            </BlockStack>
          </Card>
        </Layout.Section>
      </Layout>
    </Page>
  );
}
