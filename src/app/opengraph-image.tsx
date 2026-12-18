import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { site } from "@/data/site";

// Prévia que aparece ao compartilhar o link (WhatsApp, LinkedIn, Workana).
// As páginas de projeto definem a própria imagem em generateMetadata.
export const alt = `${site.name}, ${site.role.toLowerCase()}: sites e sistemas web, do layout ao deploy.`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Inter (licença OFL), copiada do pacote @fontsource/inter: a fonte padrão do ImageResponse não tem peso 600.
const fontDir = join(process.cwd(), "src/app/_og");
const [regular, semibold] = await Promise.all([
  readFile(join(fontDir, "inter-latin-400-normal.woff")),
  readFile(join(fontDir, "inter-latin-600-normal.woff")),
]);

export default function OpengraphImage() {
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
          background: "#000000",
          color: "#f5f5f7",
          fontFamily: "Inter",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 30, fontWeight: 600 }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: 52,
              height: 52,
              borderRadius: 14,
              background: "#4aa3ff",
              color: "#00101f",
              fontSize: 26,
            }}
          >
            {"</>"}
          </div>
          {site.name}
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 30, color: "#a1a1a6" }}>{site.role}</div>
          <div
            style={{
              marginTop: 18,
              fontSize: 88,
              fontWeight: 600,
              lineHeight: 1.04,
              letterSpacing: "-0.025em",
              maxWidth: 980,
            }}
          >
            Sites e sistemas web, do layout ao deploy.
          </div>
        </div>

        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 26, color: "#a1a1a6" }}>
          <div>React · Next.js · TypeScript</div>
          <div style={{ color: "#4aa3ff" }}>{site.city}</div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Inter", data: regular, weight: 400, style: "normal" },
        { name: "Inter", data: semibold, weight: 600, style: "normal" },
      ],
    },
  );
}
