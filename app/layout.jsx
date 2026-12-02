import { Cormorant_Garamond, Playfair_Display, DM_Sans } from "next/font/google";
import "./globals.css";
import { WEDDING_BRANDING } from "@/lib/weddingConfig";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-playfair",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-dmsans",
  display: "swap",
});

export const metadata = {
  title: `${WEDDING_BRANDING.coupleNames} Wedding Photo Booth | ${WEDDING_BRANDING.weddingDate}`,
  description:
    "Capture and share your special wedding memories with Diyan & Sofi. Create your own beautiful wedding photo souvenir.",
  openGraph: {
    title: `${WEDDING_BRANDING.coupleNames} Wedding Photo Booth | ${WEDDING_BRANDING.weddingDate}`,
    description:
      "Capture and share your special wedding memories with Diyan & Sofi. Create your own beautiful wedding photo souvenir.",
    type: "website",
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#F7F3ED",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${playfair.variable} ${dmSans.variable}`}
    >
      <body className="font-sans-ui bg-[#F7F3ED] text-[#34302D] antialiased selection:bg-[#E8DED0] selection:text-[#34302D]">
        {children}
      </body>
    </html>
  );
}
