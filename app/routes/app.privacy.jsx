import { policyPages } from "../components/policy-data.js";
import PolicyPage from "../components/policy-page.jsx";

export default function EmbeddedPrivacyPolicy() {
  return (
    <PolicyPage
      embedded
      content={policyPages.privacy}
      footerLinks={[
        { label: "Cookie Policy", to: "/app/cookie" },
        { label: "Terms of Service", to: "/app/terms" },
      ]}
    />
  );
}