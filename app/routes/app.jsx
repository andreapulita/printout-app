import { Outlet, useLoaderData, useLocation, useRouteError } from "react-router";
import { boundary } from "@shopify/shopify-app-react-router/server";
import { AppProvider } from "@shopify/shopify-app-react-router/react";
import { BlockStack, Box, Button, InlineStack, Text } from "@shopify/polaris";
import polarisStyles from "@shopify/polaris/build/esm/styles.css?url";
import { authenticate } from "../shopify.server";

export const links = () => [{ rel: "stylesheet", href: polarisStyles }];

export const loader = async ({ request }) => {
  await authenticate.admin(request);

  return { apiKey: process.env.SHOPIFY_API_KEY || "" };
};

export default function App() {
  const { apiKey } = useLoaderData();
  const location = useLocation();
  const currentPath = location.pathname;
  const appSearch = location.search;
  const homePath = appSearch ? `/app${appSearch}` : "/app";
  const registerPath = appSearch ? `/app/register${appSearch}` : "/app/register";
  const privacyPath = appSearch ? `/app/privacy${appSearch}` : "/app/privacy";
  const cookiePath = appSearch ? `/app/cookie${appSearch}` : "/app/cookie";
  const termsPath = appSearch ? `/app/terms${appSearch}` : "/app/terms";
  const showHomeButton = currentPath !== "/app";

  return (
    <AppProvider isEmbeddedApp apiKey={apiKey}>
      <Box
        padding="400"
        borderBlockEndWidth="025"
        borderColor="border"
        background="bg-surface"
      >
        <InlineStack gap="200" align="space-between" blockAlign="center">
          <InlineStack gap="200" blockAlign="center">
            <Text as="p" variant="headingMd">
              ShipSystem
            </Text>
          </InlineStack>
          <InlineStack gap="200">
            {showHomeButton && (
              <Button variant="plain" url={homePath}>
                Home
              </Button>
            )}
            <Button variant="plain" url={registerPath}>
              Registration
            </Button>
            <Button variant="plain" url={privacyPath}>
              Privacy
            </Button>
            <Button variant="plain" url={cookiePath}>
              Cookies
            </Button>
            <Button variant="plain" url={termsPath}>
              Terms
            </Button>
          </InlineStack>
        </InlineStack>
      </Box>
      <BlockStack gap="400">
        <Outlet />
      </BlockStack>
    </AppProvider>
  );
}

// Shopify needs Remix to catch some thrown responses, so that their headers are included in the response.
export function ErrorBoundary() {
  return boundary.error(useRouteError());
}

export const headers = (headersArgs) => {
  return boundary.headers(headersArgs);
};
