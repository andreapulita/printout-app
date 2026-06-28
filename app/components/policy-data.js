export const policyPages = {
  privacy: {
    tone: "blue",
    eyebrow: "Privacy Policy",
    title: "How ShipSystem handles merchant data",
    intro:
      "This page explains how the ShipSystem integration collects, uses, stores, and shares personal data when merchants connect their shop to our service.",
    sections: [
      {
        heading: "Data we access",
        paragraphs: [
          "ShipSystem may access shop details, order information, customer-related webhook payloads, authentication data, and data shared through the merchant registration flow.",
          "Based on the attached privacy documentation, this can include:",
        ],
        items: [
          "shop and store identifiers",
          "merchant contact information",
          "order and fulfillment data",
          "support and contact messages",
          "cookie and usage data when merchants visit the public site",
        ],
      },
      {
        heading: "How we use it",
        paragraphs: [
          "We use merchant data only to provide the app's order synchronization, registration, support, analytics, and compliance features.",
          "In practice, that means the data is used to:",
        ],
        items: [
          "register the shop with ShipSystem",
          "sync and manage order data",
          "provide assistance and troubleshooting",
          "fulfill legal and regulatory obligations",
        ],
      },
      {
        heading: "Retention and deletion",
        paragraphs: [
          "Data is retained only as long as it is required to operate the service, support the merchant relationship, or meet legal obligations. When an uninstall or redaction request is received, we process it according to Shopify's compliance requirements and our internal retention rules.",
          "The attached policy states that data is generally retained only for the time strictly necessary for the purpose for which it was collected, or for the period required by law or legitimate business needs.",
        ],
      },
      {
        heading: "Cookies and tracking",
        paragraphs: [
          "The attached cookie policy indicates that the public site may use session cookies, technical cookies, and third-party analytics cookies such as Google Analytics.",
          "If you want the full cookie notice to be publicly available, we can add a dedicated cookie policy page next.",
        ],
      },
      {
        heading: "Controller and contact",
        paragraphs: [
          "The attached documents identify the data controller as PRINTOUT ITALIA SRL, Via Filippo Argelati, 10, 20143 Milano (MI).",
          "For privacy questions, merchants can contact amministrazione@printout.it.",
        ],
      },
      {
        heading: "Your rights",
        paragraphs: [
          "Merchants and users can request access, correction, deletion, restriction, portability, or objection to processing, within the limits of applicable law.",
        ],
      },
    ],
  },
  cookie: {
    tone: "amber",
    eyebrow: "Cookie Policy",
    title: "How the public site uses cookies",
    intro:
      "This page summarizes the cookie practices described in the attached policy for the public ShipSystem website.",
    sections: [
      {
        heading: "Controller and contact",
        paragraphs: [
          "The attached document identifies PRINTOUT ITALIA SRL, Via Filippo Argelati, 10, 20143 Milano (MI) as the controller.",
          "Questions about cookies and privacy can be sent to amministrazione@printout.it.",
        ],
      },
      {
        heading: "What cookies are used",
        paragraphs: ["The attached policy describes three categories of cookies:"],
        items: [
          "session cookies, which expire when the browser closes",
          "technical cookies, which help the site work correctly and support troubleshooting",
          "third-party cookies, including analytics cookies such as Google Analytics",
        ],
      },
      {
        heading: "Why they are used",
        paragraphs: [
          "Cookies are used to support secure navigation, remember session state, understand site usage, and improve the public website experience.",
        ],
      },
      {
        heading: "User rights",
        paragraphs: [
          "The attached policy states that users can request access, correction, deletion, restriction, portability, and objection rights, and can contact the controller to exercise them.",
        ],
      },
      {
        heading: "More information",
        paragraphs: [
          "This page is paired with the privacy policy and terms pages for the Shopify integration.",
        ],
      },
    ],
  },
  terms: {
    tone: "green",
    eyebrow: "Terms of Service",
    title: "Terms for using ShipSystem",
    intro:
      "These terms describe the rules for using the ShipSystem service and the merchant's responsibilities when connecting a Shopify store.",
    sections: [
      {
        heading: "Service use",
        paragraphs: [
          "Merchants may use ShipSystem only for lawful business purposes and in accordance with Shopify's platform rules and app policies.",
          "The service is intended to support order synchronization, registration, support, and related operational workflows.",
        ],
      },
      {
        heading: "Accounts and access",
        paragraphs: [
          "Merchants are responsible for keeping their Shopify store credentials and app access secure and for ensuring that only authorized users connect the app.",
          "Merchants are also responsible for providing accurate registration details when connecting their store to ShipSystem.",
        ],
      },
      {
        heading: "Data handling",
        paragraphs: [
          "The app processes store data only to provide the integration features described in the app listing and related documentation.",
          "Based on the attached service documentation, data may be used for:",
        ],
        items: [
          "shop registration and account setup",
          "order synchronization and related reporting",
          "customer support and technical assistance",
          "compliance processing and retention obligations",
        ],
      },
      {
        heading: "Cookies and external services",
        paragraphs: [
          "The public site may use cookies and third-party analytics tools as described in the privacy policy.",
          "The service also uses an external registration flow to complete the ShipSystem setup.",
        ],
      },
      {
        heading: "Changes and contact",
        paragraphs: [
          "We may update these terms as the service evolves. Questions can be directed to the app support contact listed in the Shopify App Store or Partner Dashboard.",
          "The attached policy identifies PRINTOUT ITALIA SRL as the controller and amministrazione@printout.it as the contact address.",
        ],
      },
    ],
  },
};