import "./globals.css";

export const metadata = {
  title: "Maliyyəci.az MMC | Maliyyə dünyasının aydın yolu",
  description:
    "Maliyyəci.az MMC — mühasibatlıq, vergi və audit xidmətləri. Biznesinizin maliyyə işlərini peşəkarlara həvalə edin.",
  icons: {
    icon: "/assets/logo.webp",
  },
};

export const viewport = {
  themeColor: "#8f171d",
};

export default function RootLayout({ children }) {
  return (
    <html lang="az">
      <body>{children}</body>
    </html>
  );
}
