import { useState } from "react";
import { Form, useActionData, useLoaderData } from "react-router";
import {
  AppProvider as PolarisAppProvider,
  Banner,
  Button,
  FormLayout,
  InlineStack,
  Text,
  TextField,
} from "@shopify/polaris";
import polarisTranslations from "@shopify/polaris/locales/en.json";
import polarisStyles from "@shopify/polaris/build/esm/styles.css?url";
import { login } from "../../shopify.server";
import { loginErrorMessage } from "./error.server";
import PublicAuthShell from "../../components/public-auth-shell.jsx";

export const links = () => [{ rel: "stylesheet", href: polarisStyles }];

export const loader = async ({ request }) => {
  const errors = loginErrorMessage(await login(request));

  return { errors, polarisTranslations };
};

export const action = async ({ request }) => {
  const errors = loginErrorMessage(await login(request));

  return {
    errors,
  };
};

export default function Auth() {
  const loaderData = useLoaderData();
  const actionData = useActionData();
  const [shop, setShop] = useState("");
  const { errors } = actionData || loaderData;

  return (
    <PolarisAppProvider i18n={loaderData.polarisTranslations}>
      <PublicAuthShell
        eyebrow="Authentication"
        title="Log in to continue"
        description="Use your shop domain to open the Shopify install flow and return to the app in the correct admin context."
        metrics={[
          { value: "Secure", label: "Shop validation via Shopify" },
          { value: "Embedded", label: "Returns to the admin flow" },
          { value: "Consistent", label: "Matches the public install path" },
        ]}
        panelTitle="Shop login"
        panelText="Enter the myshopify.com domain for the store you want to connect."
        panelFooter="Example: my-shop-domain.myshopify.com"
      >
        {errors.shop ? (
          <Banner status="critical" title="Login error">
            {errors.shop}
          </Banner>
        ) : null}

        <Form method="post">
          <FormLayout>
            <TextField
              type="text"
              name="shop"
              label="Shop domain"
              helpText="example.myshopify.com"
              value={shop}
              onChange={setShop}
              autoComplete="on"
              error={errors.shop}
            />
            <InlineStack align="start">
              <Button submit variant="primary">
                Log in
              </Button>
            </InlineStack>
          </FormLayout>
        </Form>
      </PublicAuthShell>
    </PolarisAppProvider>
  );
}
