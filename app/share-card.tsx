import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { cacheLife } from "next/cache";
import { ImageResponse } from "next/og";
import { company } from "./company";

async function renderLogo() {
  "use cache";
  cacheLife("max");
  const logo = await readFile(join(process.cwd(), "public", company.logo), "base64");
  // Keep the emblem inside the central square for apps that crop link previews.
  return new ImageResponse(
    <div style={{ display: "flex", width: "100%", height: "100%", background: "white", alignItems: "center", justifyContent: "center" }}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={`data:image/png;base64,${logo}`} width={628} height={558} alt="" style={{ transform: "translateY(-39px)" }} />
    </div>,
    { width: 1200, height: 630 },
  ).arrayBuffer();
}

export async function shareCard() {
  return new Response(await renderLogo(), { headers: { "Content-Type": "image/png" } });
}
