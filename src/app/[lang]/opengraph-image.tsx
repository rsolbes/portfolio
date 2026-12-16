import { ImageResponse } from "next/og";
import { getDictionary } from "@/content";
import { hasLocale, locales } from "@/i18n/config";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export default async function Image({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  const locale = hasLocale(lang) ? lang : "en";
  const t = getDictionary(locale);

  const title =
    locale === "es"
      ? "Ingeniería de software y sistemas que puedes verificar."
      : "Engineering software and systems you can verify.";

  const subtitle =
    locale === "es"
      ? "Seguridad en Microsoft 365 y Entra ID, aplicaciones .NET y TypeScript, pipelines CI en GitHub Actions y SQL Server."
      : "Microsoft 365 and Entra ID security, .NET and TypeScript applications, GitHub Actions CI pipelines, and SQL Server systems.";

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          backgroundColor: "#0a0f1a",
          color: "#e7ebf2",
          fontFamily: "system-ui, sans-serif",
          position: "relative",
        }}
      >
        {/* Glow */}
        <div
          style={{
            position: "absolute",
            top: "-100px",
            right: "-80px",
            width: "560px",
            height: "560px",
            borderRadius: "50%",
            background: "radial-gradient(circle, rgba(61, 157, 255, 0.22) 0%, transparent 65%)",
          }}
        />

        {/* Top bar */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
            <div
              style={{
                width: "44px",
                height: "44px",
                borderRadius: "50%",
                border: "1px solid rgba(148, 163, 184, 0.25)",
                backgroundColor: "#0e1522",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "15px",
                fontWeight: 700,
                color: "#3d9dff",
                fontFamily: "monospace",
              }}
            >
              RS
            </div>
            <div style={{ fontSize: "20px", fontWeight: 600, letterSpacing: "-0.01em", color: "#e7ebf2" }}>
              {t.site.name}
            </div>
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "8px",
              padding: "8px 16px",
              borderRadius: "9999px",
              border: "1px solid rgba(61, 157, 255, 0.35)",
              backgroundColor: "rgba(61, 157, 255, 0.08)",
              color: "#79bcff",
              fontSize: "14px",
              fontWeight: 500,
              fontFamily: "monospace",
              letterSpacing: "0.08em",
              textTransform: "uppercase",
            }}
          >
            Full-Stack · Cloud Security · Systems
          </div>
        </div>

        {/* Hero headline & subheadline */}
        <div style={{ display: "flex", flexDirection: "column", gap: "20px", maxWidth: "980px" }}>
          <div
            style={{
              fontSize: "52px",
              fontWeight: 700,
              lineHeight: 1.12,
              letterSpacing: "-0.035em",
              color: "#ffffff",
            }}
          >
            {title}
          </div>
          <div
            style={{
              fontSize: "23px",
              lineHeight: 1.45,
              color: "#98a3b6",
              fontWeight: 400,
            }}
          >
            {subtitle}
          </div>
        </div>

        {/* Footer chips */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(148, 163, 184, 0.15)",
            paddingTop: "24px",
            fontSize: "15px",
            fontFamily: "monospace",
            color: "#7a869b",
          }}
        >
          <div style={{ display: "flex", gap: "24px" }}>
            <span>C# · .NET</span>
            <span>·</span>
            <span>M365 · Entra ID</span>
            <span>·</span>
            <span>GitHub Actions CI/CD</span>
            <span>·</span>
            <span>SQL Server · PostgreSQL</span>
          </div>
          <div style={{ color: "#3d9dff" }}>rodrigosolbes.com</div>
        </div>
      </div>
    ),
    { ...size }
  );
}
