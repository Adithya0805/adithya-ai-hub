import React from "react";
import { Link } from "react-router-dom";
import { Logo } from "./Logo";
import { MessageCircle } from "lucide-react";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer
      style={{
        borderTop: "1px solid var(--border)",
        backgroundColor: "var(--bg-0)",
        paddingTop: "64px",
        paddingBottom: "48px",
      }}
    >
      <div className="site-container">
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "space-between",
            alignItems: "center",
            gap: "32px",
            paddingBottom: "40px",
            borderBottom: "1px solid var(--border)",
          }}
        >
          <div>
            <Logo variant="full" size="md" />
            <p
              style={{
                fontSize: "14px",
                color: "var(--text-2)",
                marginTop: "12px",
                maxWidth: "360px",
                lineHeight: "1.6",
              }}
            >
              Freelance web &amp; AI developer. Crafting fast web platforms and practical AI workflows for small businesses.
            </p>
          </div>

          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "24px",
              alignItems: "center",
            }}
          >
            <Link
              to="/work"
              style={{
                fontSize: "14px",
                color: "var(--text-2)",
                textDecoration: "none",
                transition: "color 0.2s ease",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "var(--text-1)")}
              onMouseLeave={(e) => (e.currentTarget.style.color = "var(--text-2)")}
            >
              Work
            </Link>
            <Link
              to="/services"
              style={{
                fontSize: "14px",
                color: "var(--text-2)",
                textDecoration: "none",
                transition: "color 0.2s ease",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "var(--text-1)")}
              onMouseLeave={(e) => (e.currentTarget.style.color = "var(--text-2)")}
            >
              Services
            </Link>
            <Link
              to="/blog"
              style={{
                fontSize: "14px",
                color: "var(--text-2)",
                textDecoration: "none",
                transition: "color 0.2s ease",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "var(--text-1)")}
              onMouseLeave={(e) => (e.currentTarget.style.color = "var(--text-2)")}
            >
              Blog
            </Link>
            <Link
              to="/about"
              style={{
                fontSize: "14px",
                color: "var(--text-2)",
                textDecoration: "none",
                transition: "color 0.2s ease",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "var(--text-1)")}
              onMouseLeave={(e) => (e.currentTarget.style.color = "var(--text-2)")}
            >
              About
            </Link>
            <Link
              to="/contact"
              style={{
                fontSize: "14px",
                color: "var(--text-2)",
                textDecoration: "none",
                transition: "color 0.2s ease",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "var(--text-1)")}
              onMouseLeave={(e) => (e.currentTarget.style.color = "var(--text-2)")}
            >
              Contact
            </Link>
            <a
              href="https://wa.me/918825714576?text=Hi%20Adithya%2C%20I%20have%20a%20project%20in%20mind%20and%20would%20like%20to%20discuss."
              target="_blank"
              rel="noopener noreferrer"
              style={{
                fontSize: "14px",
                color: "var(--accent)",
                textDecoration: "none",
                display: "inline-flex",
                alignItems: "center",
                gap: "6px",
                fontWeight: "500",
              }}
            >
              <MessageCircle size={15} />
              <span>WhatsApp</span>
            </a>
          </div>
        </div>

        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "space-between",
            alignItems: "center",
            paddingTop: "24px",
            fontSize: "13px",
            color: "var(--text-3)",
            gap: "16px",
          }}
        >
          <div>
            &copy; {currentYear} Adithya Kuppusamy. All rights reserved.
          </div>
          <div style={{ display: "flex", gap: "20px" }}>
            <Link
              to="/privacy"
              style={{ color: "var(--text-3)", textDecoration: "none" }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "var(--text-2)")}
              onMouseLeave={(e) => (e.currentTarget.style.color = "var(--text-3)")}
            >
              Privacy Policy
            </Link>
            <Link
              to="/terms"
              style={{ color: "var(--text-3)", textDecoration: "none" }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "var(--text-2)")}
              onMouseLeave={(e) => (e.currentTarget.style.color = "var(--text-3)")}
            >
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
