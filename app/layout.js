import { Inter } from "next/font/google";
import ButtonWaves from "./components/ButtonWaves";
import "./globals.css";

const inter = Inter({
  subsets: ["latin", "latin-ext"],
  display: "swap",
});

export const metadata = {
  title: "Maliyyəci.az MMC | Maliyyə dünyasının aydın yolu",
  description:
    "Maliyyəci.az MMC — mühasibatlıq, vergi və audit xidmətləri. Biznesinizin maliyyə işlərini peşəkarlara həvalə edin.",
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
    apple: "/assets/brand-mark.png",
  },
};

export const viewport = {
  themeColor: "#8f171d",
};

export default function RootLayout({ children }) {
  return (
    <html lang="az" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: "document.documentElement.classList.add('js')",
          }}
        />
      </head>
      <body className={inter.className}>
        <ButtonWaves />
        {children}
      </body>
    </html>
  );
}
