import PublicNavbar from "../components/public-navbar.jsx";
import PolicyPage from "../components/policy-page.jsx";
import { policyPages } from "../components/policy-data.js";

export default function CookiePolicy() {
  return (
    <>
      <PublicNavbar />
      <PolicyPage
        content={policyPages.cookie}
        footerLinks={[{ label: "View Privacy Policy", to: "/privacy" }]}
      />
    </>
  );
}