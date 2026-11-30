import React from "react";
import { Laptop, Smartphone, ExternalLink } from "lucide-react";

interface MockupProps {
  style?: React.CSSProperties;
  className?: string;
}

/**
 * Laptop Screen Mockup Placeholder for Aranya Organic Dairy
 * Drop-in screenshot friendly
 */
export function AranyaLaptopMockup({ style }: MockupProps) {
  return (
    <div
      style={{
        width: "100%",
        maxWidth: "480px",
        borderRadius: "10px",
        backgroundColor: "var(--bg-1)",
        border: "1px solid var(--border)",
        boxShadow: "0 20px 50px rgba(0, 0, 0, 0.45)",
        overflow: "hidden",
        position: "relative",
        ...style,
      }}
    >
      {/* Browser Top Bar */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "8px 12px",
          backgroundColor: "var(--bg-2)",
          borderBottom: "1px solid var(--border)",
        }}
      >
        <div style={{ display: "flex", gap: "6px", alignItems: "center" }}>
          <span style={{ width: "8px", height: "8px", borderRadius: "50%", backgroundColor: "#ff5f56" }} />
          <span style={{ width: "8px", height: "8px", borderRadius: "50%", backgroundColor: "#ffbd2e" }} />
          <span style={{ width: "8px", height: "8px", borderRadius: "50%", backgroundColor: "#27c93f" }} />
        </div>
        <div
          style={{
            fontSize: "11px",
            color: "var(--text-2)",
            fontFamily: "var(--font-mono)",
            backgroundColor: "var(--bg-1)",
            padding: "2px 14px",
            borderRadius: "4px",
            border: "1px solid var(--border)",
          }}
        >
          aranyaorganicdairyfarm.com
        </div>
        <div style={{ width: "24px" }} />
      </div>

      {/* Screen Frame Viewport */}
      <div
        style={{
          backgroundColor: "#0d1712",
          color: "var(--text-1)",
          padding: "18px",
          height: "260px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Header */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
            <span
              style={{
                width: "18px",
                height: "18px",
                borderRadius: "50%",
                backgroundColor: "var(--accent)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "10px",
                fontWeight: "700",
                color: "#0a0a0a",
              }}
            >
              A
            </span>
            <span style={{ fontSize: "11px", fontWeight: "600", letterSpacing: "1px", textTransform: "uppercase" }}>
              ARANYA ORGANIC DAIRY
            </span>
          </div>
          <div style={{ display: "flex", gap: "8px", fontSize: "10px", color: "var(--text-2)" }}>
            <span>A2 Milk</span>
            <span>Bilona Ghee</span>
            <span>Catalog</span>
          </div>
        </div>

        {/* Content Preview */}
        <div style={{ margin: "14px 0" }}>
          <p style={{ fontSize: "10px", color: "var(--accent)", textTransform: "uppercase", letterSpacing: "1px" }}>
            Vedic Dairy · Shoolagiri
          </p>
          <h4 style={{ fontFamily: "var(--font-serif)", fontSize: "18px", fontWeight: "400", margin: "4px 0 8px" }}>
            Pure A2 Gir Cow Milk &amp; Vedic Bilona Ghee
          </h4>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "8px" }}>
            <div
              style={{
                backgroundColor: "rgba(255, 255, 255, 0.04)",
                border: "1px solid rgba(255, 255, 255, 0.08)",
                borderRadius: "6px",
                padding: "8px",
              }}
            >
              <div style={{ fontSize: "11px", fontWeight: "600" }}>Raw A2 Milk</div>
              <div style={{ fontSize: "10px", color: "var(--text-2)" }}>Daily morning batch</div>
              <div style={{ fontSize: "11px", color: "var(--accent)", marginTop: "4px" }}>₹85 / Litre</div>
            </div>
            <div
              style={{
                backgroundColor: "rgba(255, 255, 255, 0.04)",
                border: "1px solid rgba(255, 255, 255, 0.08)",
                borderRadius: "6px",
                padding: "8px",
              }}
            >
              <div style={{ fontSize: "11px", fontWeight: "600" }}>Cultured Ghee</div>
              <div style={{ fontSize: "10px", color: "var(--text-2)" }}>Curd churned Vedic</div>
              <div style={{ fontSize: "11px", color: "var(--accent)", marginTop: "4px" }}>₹1,450 / 500ml</div>
            </div>
          </div>
        </div>

        {/* Floating Ask Farm AI pill */}
        <div
          style={{
            backgroundColor: "rgba(200, 169, 110, 0.12)",
            border: "1px solid rgba(200, 169, 110, 0.25)",
            borderRadius: "6px",
            padding: "6px 10px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            fontSize: "10px",
          }}
        >
          <span style={{ color: "var(--text-1)" }}>Ask Farm AI: "Do you deliver to Hosur?"</span>
          <span style={{ color: "var(--accent)", fontWeight: "600" }}>Answers live 24/7</span>
        </div>
      </div>
    </div>
  );
}

/**
 * Mobile Phone Mockup for SR Travels
 */
export function SRTravelsPhoneMockup({ style }: MockupProps) {
  return (
    <div
      style={{
        width: "210px",
        borderRadius: "24px",
        backgroundColor: "var(--bg-1)",
        border: "3px solid #282828",
        boxShadow: "0 20px 40px rgba(0, 0, 0, 0.5)",
        overflow: "hidden",
        position: "relative",
        ...style,
      }}
    >
      {/* Phone Notch */}
      <div
        style={{
          width: "70px",
          height: "12px",
          backgroundColor: "#282828",
          margin: "0 auto",
          borderBottomLeftRadius: "8px",
          borderBottomRightRadius: "8px",
        }}
      />

      <div
        style={{
          padding: "12px",
          backgroundColor: "#0d0f14",
          color: "var(--text-1)",
          minHeight: "280px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
        }}
      >
        <div>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "8px" }}>
            <span style={{ fontSize: "10px", fontWeight: "700", color: "var(--accent)" }}>SR TRAVELS</span>
            <span style={{ fontSize: "8.5px", color: "var(--text-3)" }}>TAMIL NADU</span>
          </div>

          <div
            style={{
              backgroundColor: "rgba(255, 255, 255, 0.05)",
              borderRadius: "8px",
              padding: "8px",
              marginBottom: "8px",
            }}
          >
            <div style={{ fontSize: "8.5px", color: "var(--text-2)" }}>ROUTE SELECTOR</div>
            <div style={{ fontSize: "10px", fontWeight: "600", marginTop: "2px" }}>Chennai → Vellore</div>
            <div style={{ fontSize: "8.5px", color: "var(--text-2)", marginTop: "4px" }}>Sedan · ₹14/km</div>
          </div>

          <div
            style={{
              backgroundColor: "rgba(255, 255, 255, 0.05)",
              borderRadius: "8px",
              padding: "8px",
            }}
          >
            <div style={{ fontSize: "8.5px", color: "var(--text-2)" }}>FARE ESTIMATE</div>
            <div style={{ fontSize: "13px", fontWeight: "700", color: "var(--accent)", marginTop: "2px" }}>
              ₹2,150
            </div>
            <div style={{ fontSize: "8px", color: "var(--text-3)" }}>Includes driver bata &amp; fuel</div>
          </div>
        </div>

        <div
          style={{
            backgroundColor: "var(--accent)",
            color: "#0a0a0a",
            textAlign: "center",
            padding: "6px",
            borderRadius: "6px",
            fontSize: "9px",
            fontWeight: "700",
          }}
        >
          Confirm via WhatsApp
        </div>
      </div>
    </div>
  );
}

/**
 * Phone Mockup for Dino Leathers (PWA D2C catalog)
 */
export function DinoPhoneMockup({ style }: MockupProps) {
  return (
    <div
      style={{
        width: "200px",
        borderRadius: "24px",
        backgroundColor: "var(--bg-1)",
        border: "3px solid #282828",
        boxShadow: "0 20px 40px rgba(0, 0, 0, 0.5)",
        overflow: "hidden",
        position: "relative",
        ...style,
      }}
    >
      {/* Phone Notch */}
      <div
        style={{
          width: "60px",
          height: "10px",
          backgroundColor: "#282828",
          margin: "0 auto",
          borderBottomLeftRadius: "6px",
          borderBottomRightRadius: "6px",
        }}
      />

      <div
        style={{
          padding: "12px",
          backgroundColor: "#14100c",
          color: "var(--text-1)",
          minHeight: "270px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
        }}
      >
        <div>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "8px" }}>
            <span style={{ fontSize: "10px", fontWeight: "700", color: "#d8be87" }}>DINO LEATHERS</span>
            <span style={{ fontSize: "8px", color: "var(--text-3)" }}>AMBUR</span>
          </div>

          <div
            style={{
              backgroundColor: "rgba(255, 255, 255, 0.05)",
              borderRadius: "8px",
              padding: "6px",
              marginBottom: "8px",
            }}
          >
            <div
              style={{
                height: "60px",
                borderRadius: "4px",
                backgroundColor: "rgba(200, 169, 110, 0.15)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "9px",
                color: "var(--accent)",
              }}
            >
              [Product Shot]
            </div>
            <div style={{ fontSize: "9.5px", fontWeight: "600", marginTop: "6px" }}>Bifold Leather Wallet</div>
            <div style={{ fontSize: "9px", color: "var(--accent)" }}>₹899 · Full Grain</div>
          </div>

          <div style={{ fontSize: "8px", color: "var(--text-2)", lineHeight: "1.3" }}>
            ✓ Monogram embossing
            <br />✓ 1-click WhatsApp order
          </div>
        </div>

        <div
          style={{
            backgroundColor: "rgba(200, 169, 110, 0.2)",
            border: "1px solid var(--accent)",
            color: "var(--accent)",
            textAlign: "center",
            padding: "5px",
            borderRadius: "6px",
            fontSize: "8.5px",
            fontWeight: "600",
          }}
        >
          1-Tap Shareable Catalog
        </div>
      </div>
    </div>
  );
}
