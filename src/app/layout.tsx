import type { Metadata, Viewport } from "next";
import "@fontsource-variable/plus-jakarta-sans";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";
import Navbar from "@/components/Navbar";
import { PROFILE, SITE_URL } from "@/data/profile";

const description =
  "Portofolio Najwa Latifah, Product Designer (UI/UX) dari Jakarta: 18 proyek website, aplikasi mobile, dashboard, dan game.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${PROFILE.name} | ${PROFILE.role}`,
    template: `%s | ${PROFILE.name}`,
  },
  description,
  authors: [{ name: PROFILE.name }],
  keywords: ["Najwa Latifah", "UI/UX Designer", "Product Designer", "Portofolio", "Jakarta", "Figma"],
  openGraph: {
    type: "website",
    locale: "id_ID",
    url: SITE_URL,
    siteName: PROFILE.name,
    title: `${PROFILE.name} | ${PROFILE.role}`,
    description,
  },
  twitter: { card: "summary_large_image", title: `${PROFILE.name} | ${PROFILE.role}`, description },
};

export const viewport: Viewport = {
  themeColor: "#F3F1EC",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id">
      <body>
        <SmoothScroll>
          <Navbar />
          {children}
        </SmoothScroll>
      </body>
    </html>
  );
}
