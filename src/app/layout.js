import { Manrope, DM_Sans } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin", "latin-ext"],
  display: "swap",
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin", "latin-ext"],
  display: "swap",
});

export const metadata = {
  title: "Aras Temizlik | Ankara Profesyonel Koltuk Temizliği",

  description:
    "Aras Temizlik ile yaşam alanlarınıza ferahlık katın. Ankara'da profesyonel koltuk temizliği hizmetleri.",

  applicationName: "Aras Temizlik",

  keywords: [
    "Aras Temizlik",
    "Ankara koltuk yıkama",
    "Ankara koltuk temizliği",
    "Çankaya koltuk yıkama",
    "Koru Mahallesi koltuk temizliği",
    "Profesyonel koltuk temizliği",
  ],
};

export default function RootLayout({ children }) {
  return (
    <html lang="tr">
      <body className={`${manrope.variable} ${dmSans.variable} antialiased`}>
        <Navbar />

        {children}
        <Footer />
      </body>
    </html>
  );
}
