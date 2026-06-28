import { policyPages } from "../components/policy-data.js";
import PolicyPage from "../components/policy-page.jsx";

export default function EmbeddedCookiePolicy() {
  return (
    <PolicyPage
      embedded
      content={policyPages.cookie}
      footerLinks={[{ label: "Privacy Policy", to: "/app/privacy" }]}
    />
  );
}