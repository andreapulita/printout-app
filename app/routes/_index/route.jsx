import { redirect } from "@remix-run/node";
import { Form, useLoaderData } from "@remix-run/react";
import { login } from "../../shopify.server";
import styles from "./styles.module.css";

export const loader = async ({ request }) => {
  const url = new URL(request.url);

  if (url.searchParams.get("shop")) {
    throw redirect(`/app?${url.searchParams.toString()}`);
  }

  return { showForm: Boolean(login) };
};

export default function App() {
  const { showForm } = useLoaderData();

  return (
    <div className={styles.index}>
      <div className={styles.content}>
        <h1 className={styles.heading}>Order Management Integration</h1>
        <p className={styles.text}>
          Seamlessly connect your Shopify store with our external order management platform for enhanced synchronization and control.
        </p>
        {showForm && (
          <Form className={styles.form} method="post" action="/auth/login">
            <label className={styles.label}>
              <span>Shop domain</span>
              <input className={styles.input} type="text" name="shop" />
              <span>e.g: my-shop-domain.myshopify.com</span>
            </label>
            <button className={styles.button} type="submit">
              Install App
            </button>
          </Form>
        )}
        <ul className={styles.list}>
          <li>
            <strong>Real-time Order Sync</strong>. Automatically synchronize your Shopify orders with our external platform for unified management and reporting.
          </li>
          <li>
            <strong>Secure API Integration</strong>. Permanent access tokens ensure continuous, secure communication between your store and our service without manual renewals.
          </li>
          <li>
            <strong>Advanced Order Control</strong>. Read and write capabilities allow full order management - update statuses, add notes, and modify order details from our platform.
          </li>
          <li>
            <strong>Easy Setup</strong>. Simple two-step registration process connects your store in minutes with our external login and automated credential sharing.
          </li>
        </ul>
        
        <div style={{ marginTop: '2rem', padding: '1rem', backgroundColor: '#f8f9fa', borderRadius: '8px', border: '1px solid #e9ecef' }}>
          <h3 style={{ margin: '0 0 0.5rem 0', fontSize: '1.1rem', color: '#495057' }}>How it works:</h3>
          <ol style={{ margin: '0', paddingLeft: '1.5rem', color: '#6c757d' }}>
            <li>Install the app to your Shopify store</li>
            <li>Login to our external platform in a new tab</li>
            <li>Register your shop to enable order synchronization</li>
            <li>Start managing orders from both platforms</li>
          </ol>
        </div>
      </div>
    </div>
  );
}
