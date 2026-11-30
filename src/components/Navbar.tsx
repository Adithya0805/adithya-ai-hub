import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, MessageCircle } from "lucide-react";
import { Logo } from "./Logo";
import { TRANSITION_EASE } from "@/lib/motion";

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname, location.hash]);

  return (
    <>
      <nav
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 100,
          height: "64px",
          display: "flex",
          alignItems: "center",
          backdropFilter: "blur(20px)",
          WebkitBackdropFilter: "blur(20px)",
          backgroundColor: "rgba(10, 10, 10, 0.85)",
          borderBottom: "1px solid var(--border)",
        }}
      >
        <div
          style={{
            maxWidth: "var(--max)",
            margin: "0 auto",
            width: "100%",
            padding: "0 24px",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          {/* Logo */}
          <Logo variant="full" size="md" />

          {/* Desktop Nav Links */}
          <div
            className="nav-links"
            style={{
              display: "flex",
              gap: "24px",
              alignItems: "center",
            }}
          >
            {/* Home */}
            <Link
              to="/"
              style={{
                fontSize: "14px",
                color: location.pathname === "/" ? "var(--text-1)" : "var(--text-2)",
                fontWeight: location.pathname === "/" ? "600" : "400",
                textDecoration: "none",
                position: "relative",
                padding: "6px 0",
                transition: "color 0.2s ease",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "var(--text-1)")}
              onMouseLeave={(e) =>
                (e.currentTarget.style.color =
                  location.pathname === "/" ? "var(--text-1)" : "var(--text-2)")
              }
            >
              Home
              {location.pathname === "/" && (
                <motion.span
                  layoutId="nav-underline"
                  style={{
                    position: "absolute",
                    bottom: "-2px",
                    left: 0,
                    right: 0,
                    height: "2px",
                    background: "var(--accent)",
                    borderRadius: "2px",
                  }}
                  transition={{ duration: 0.3 }}
                />
              )}
            </Link>

            {/* Work */}
            <Link
              to="/work"
              style={{
                fontSize: "14px",
                color:
                  location.pathname === "/work" || location.pathname === "/projects"
                    ? "var(--text-1)"
                    : "var(--text-2)",
                fontWeight:
                  location.pathname === "/work" || location.pathname === "/projects"
                    ? "600"
                    : "400",
                textDecoration: "none",
                position: "relative",
                padding: "6px 0",
                transition: "color 0.2s ease",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "var(--text-1)")}
              onMouseLeave={(e) =>
                (e.currentTarget.style.color =
                  location.pathname === "/work" || location.pathname === "/projects"
                    ? "var(--text-1)"
                    : "var(--text-2)")
              }
            >
              Work
              {(location.pathname === "/work" || location.pathname === "/projects") && (
                <motion.span
                  layoutId="nav-underline"
                  style={{
                    position: "absolute",
                    bottom: "-2px",
                    left: 0,
                    right: 0,
                    height: "2px",
                    background: "var(--accent)",
                    borderRadius: "2px",
                  }}
                  transition={{ duration: 0.3 }}
                />
              )}
            </Link>

            {/* Services */}
            <Link
              to="/services"
              style={{
                fontSize: "14px",
                color: location.pathname === "/services" ? "var(--text-1)" : "var(--text-2)",
                fontWeight: location.pathname === "/services" ? "600" : "400",
                textDecoration: "none",
                position: "relative",
                padding: "6px 0",
                transition: "color 0.2s ease",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "var(--text-1)")}
              onMouseLeave={(e) =>
                (e.currentTarget.style.color =
                  location.pathname === "/services" ? "var(--text-1)" : "var(--text-2)")
              }
            >
              Services
              {location.pathname === "/services" && (
                <motion.span
                  layoutId="nav-underline"
                  style={{
                    position: "absolute",
                    bottom: "-2px",
                    left: 0,
                    right: 0,
                    height: "2px",
                    background: "var(--accent)",
                    borderRadius: "2px",
                  }}
                  transition={{ duration: 0.3 }}
                />
              )}
            </Link>

            {/* Blog */}
            <Link
              to="/blog"
              style={{
                fontSize: "14px",
                color: location.pathname.startsWith("/blog") ? "var(--text-1)" : "var(--text-2)",
                fontWeight: location.pathname.startsWith("/blog") ? "600" : "400",
                textDecoration: "none",
                position: "relative",
                padding: "6px 0",
                transition: "color 0.2s ease",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "var(--text-1)")}
              onMouseLeave={(e) =>
                (e.currentTarget.style.color =
                  location.pathname.startsWith("/blog") ? "var(--text-1)" : "var(--text-2)")
              }
            >
              Blog
              {location.pathname.startsWith("/blog") && (
                <motion.span
                  layoutId="nav-underline"
                  style={{
                    position: "absolute",
                    bottom: "-2px",
                    left: 0,
                    right: 0,
                    height: "2px",
                    background: "var(--accent)",
                    borderRadius: "2px",
                  }}
                  transition={{ duration: 0.3 }}
                />
              )}
            </Link>

            {/* About */}
            <Link
              to="/about"
              style={{
                fontSize: "14px",
                color: location.pathname === "/about" ? "var(--text-1)" : "var(--text-2)",
                fontWeight: location.pathname === "/about" ? "600" : "400",
                textDecoration: "none",
                position: "relative",
                padding: "6px 0",
                transition: "color 0.2s ease",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "var(--text-1)")}
              onMouseLeave={(e) =>
                (e.currentTarget.style.color =
                  location.pathname === "/about" ? "var(--text-1)" : "var(--text-2)")
              }
            >
              About
              {location.pathname === "/about" && (
                <motion.span
                  layoutId="nav-underline"
                  style={{
                    position: "absolute",
                    bottom: "-2px",
                    left: 0,
                    right: 0,
                    height: "2px",
                    background: "var(--accent)",
                    borderRadius: "2px",
                  }}
                  transition={{ duration: 0.3 }}
                />
              )}
            </Link>

            {/* Contact */}
            <Link
              to="/contact"
              style={{
                fontSize: "14px",
                color: location.pathname === "/contact" ? "var(--text-1)" : "var(--text-2)",
                fontWeight: location.pathname === "/contact" ? "600" : "400",
                textDecoration: "none",
                position: "relative",
                padding: "6px 0",
                transition: "color 0.2s ease",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "var(--text-1)")}
              onMouseLeave={(e) =>
                (e.currentTarget.style.color =
                  location.pathname === "/contact" ? "var(--text-1)" : "var(--text-2)")
              }
            >
              Contact
              {location.pathname === "/contact" && (
                <motion.span
                  layoutId="nav-underline"
                  style={{
                    position: "absolute",
                    bottom: "-2px",
                    left: 0,
                    right: 0,
                    height: "2px",
                    background: "var(--accent)",
                    borderRadius: "2px",
                  }}
                  transition={{ duration: 0.3 }}
                />
              )}
            </Link>

            {/* WhatsApp CTA */}
            <div style={{ display: "flex", alignItems: "center", marginLeft: "12px" }}>
              <a
                href="https://wa.me/918825714576?text=Hi%20Adithya%2C%20I%20have%20a%20project%20in%20mind%20and%20would%20like%20to%20discuss."
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Direct WhatsApp message"
                className="btn-primary"
                style={{
                  padding: "8px 16px",
                  fontSize: "13px",
                  minHeight: "36px",
                  borderRadius: "6px",
                }}
              >
                <MessageCircle size={15} />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Mobile Menu Toggle Button (Tap target >= 44px) */}
          <button
            type="button"
            className="mobile-menu-btn"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label={mobileMenuOpen ? "Close menu" : "Open navigation menu"}
            aria-expanded={mobileMenuOpen}
            style={{
              display: "none",
              minWidth: "44px",
              minHeight: "44px",
              background: "var(--bg-1)",
              border: "1px solid var(--border)",
              borderRadius: "8px",
              color: "var(--text-1)",
              cursor: "pointer",
              alignItems: "center",
              justifyContent: "center",
              padding: 0,
            }}
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      {/* Full-Screen Mobile Menu (Tap targets >= 44px) */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.25, ease: TRANSITION_EASE }}
            style={{
              position: "fixed",
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              height: "100dvh",
              zIndex: 999,
              backgroundColor: "rgba(10, 10, 10, 0.98)",
              backdropFilter: "blur(24px)",
              WebkitBackdropFilter: "blur(24px)",
              padding: "24px 20px 32px",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              overflowY: "auto",
            }}
          >
            {/* Top Bar with Logo and Close Button */}
            <div>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  paddingBottom: "16px",
                  borderBottom: "1px solid var(--border)",
                  marginBottom: "24px",
                }}
              >
                <div onClick={() => setMobileMenuOpen(false)}>
                  <Logo variant="full" size="md" />
                </div>
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  aria-label="Close menu"
                  style={{
                    minWidth: "44px",
                    minHeight: "44px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    background: "var(--bg-1)",
                    border: "1px solid var(--border)",
                    borderRadius: "8px",
                    color: "var(--text-1)",
                    cursor: "pointer",
                  }}
                >
                  <X size={22} />
                </button>
              </div>

              {/* Mobile Main Nav Items (44px+ tap target) */}
              <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                {[
                  { label: "Home", path: "/" },
                  { label: "Work", path: "/work" },
                  { label: "Services", path: "/services" },
                  { label: "Blog", path: "/blog" },
                  { label: "About", path: "/about" },
                  { label: "Contact", path: "/contact" },
                ].map((item) => {
                  const isActive =
                    item.path === "/blog"
                      ? location.pathname.startsWith("/blog")
                      : location.pathname === item.path;
                  return (
                    <Link
                      key={item.path}
                      to={item.path}
                      onClick={() => setMobileMenuOpen(false)}
                      style={{
                        minHeight: "48px",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        padding: "0 16px",
                        fontSize: "18px",
                        fontFamily: "var(--font-serif)",
                        color: isActive ? "var(--accent)" : "var(--text-1)",
                        textDecoration: "none",
                        borderRadius: "8px",
                        backgroundColor: isActive ? "var(--bg-2)" : "transparent",
                        border: isActive ? "1px solid var(--border)" : "1px solid transparent",
                      }}
                    >
                      <span>{item.label}</span>
                      <span style={{ fontSize: "14px", color: "var(--text-3)" }}>→</span>
                    </Link>
                  );
                })}
              </div>
            </div>

            {/* Mobile Bottom WhatsApp Action */}
            <div style={{ paddingTop: "24px", borderTop: "1px solid var(--border)" }}>
              <a
                href="https://wa.me/918825714576?text=Hi%20Adithya%2C%20I%20have%20a%20project%20in%20mind%20and%20would%20like%20to%20discuss."
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileMenuOpen(false)}
                className="btn-primary"
                style={{
                  width: "100%",
                  minHeight: "48px",
                  fontSize: "15px",
                }}
              >
                <MessageCircle size={18} />
                <span>WhatsApp Adithya</span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
