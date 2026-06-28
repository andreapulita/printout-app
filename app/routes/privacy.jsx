import PublicNavbar from "../components/public-navbar.jsx";
import PolicyPage from "../components/policy-page.jsx";
import { policyPages } from "../components/policy-data.js";

export default function PrivacyPolicy() {
  return (
    <>
      <PublicNavbar />
      <PolicyPage
        content={policyPages.privacy}
        footerLinks={[
          { label: "View Cookie Policy", to: "/cookie" },
          { label: "View Terms of Service", to: "/terms" },
        ]}
      />
    </>
  );
}