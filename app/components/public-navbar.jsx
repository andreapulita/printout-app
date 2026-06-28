import { Link, useLocation } from "react-router";

const navStyle = {
  position: "sticky",
  top: 0,
  zIndex: 10,
  background: "rgba(255, 255, 255, 0.92)",
  backdropFilter: "blur(12px)",
  borderBottom: "1px solid rgba(148, 163, 184, 0.22)",
};

const innerStyle = {
  maxWidth: "1120px",
  margin: "0 auto",
  padding: "16px 20px",
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  gap: "16px",
  flexWrap: "wrap",
};

const brandStyle = {
  display: "flex",
  flexDirection: "column",
  gap: "2px",
};

const titleStyle = {
  margin: 0,
  fontSize: "1rem",
  fontWeight: 700,
  color: "#111827",
};

const subtitleStyle = {
  margin: 0,
  fontSize: "0.875rem",
  color: "#6b7280",
};

const actionsStyle = {
  display: "flex",
  alignItems: "center",
  gap: "8px",
  flexWrap: "wrap",
};

const baseLinkStyle = {
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  padding: "9px 14px",
  borderRadius: "999px",
  textDecoration: "none",
  fontSize: "0.92rem",
  fontWeight: 600,
  border: "1px solid transparent",
  transition: "background 160ms ease, color 160ms ease, border-color 160ms ease",
};

const inactiveStyle = {
  ...baseLinkStyle,
  color: "#374151",
  background: "#f8fafc",
  borderColor: "rgba(148, 163, 184, 0.25)",
};

const activeStyle = {
  ...baseLinkStyle,
  color: "#111827",
  background: "#e5e7eb",
  borderColor: "#d1d5db",
};

export default function PublicNavbar() {
  const location = useLocation();

  const isActive = (path) => location.pathname === path;
  const search = location.search;
  const homePath = `/${search}`;
  const registrationPath = `/auth/login${search}`;
  const privacyPath = search ? `/privacy${search}` : "/privacy";
  const cookiePath = search ? `/cookie${search}` : "/cookie";
  const termsPath = search ? `/terms${search}` : "/terms";

  return (
    <header style={navStyle}>
      <div style={innerStyle}>
        <div style={brandStyle}>
          <p style={titleStyle}>ShipSystem</p>
          <p style={subtitleStyle}>Public policies and app access</p>
        </div>
        <nav style={actionsStyle} aria-label="Public navigation">
          <Link to={homePath} style={isActive("/") ? activeStyle : inactiveStyle}>
            Home
          </Link>
          <Link to={registrationPath} style={isActive("/auth/login") ? activeStyle : inactiveStyle}>
            Registration
          </Link>
          <Link to={privacyPath} style={isActive("/privacy") ? activeStyle : inactiveStyle}>
            Privacy
          </Link>
          <Link to={cookiePath} style={isActive("/cookie") ? activeStyle : inactiveStyle}>
            Cookies
          </Link>
          <Link to={termsPath} style={isActive("/terms") ? activeStyle : inactiveStyle}>
            Terms
          </Link>
        </nav>
      </div>
    </header>
  );
}