import { policyPages } from "../components/policy-data.js";
import PolicyPage from "../components/policy-page.jsx";

export default function EmbeddedTermsOfService() {
  return (
    <PolicyPage
      embedded
      content={policyPages.terms}
      footerLinks={[{ label: "Privacy Policy", to: "/app/privacy" }]}
    />
  );
}