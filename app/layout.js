import "./globals.css";

export const metadata = {
  title: "Maliyyəci.az MMC | Maliyyə dünyasının aydın yolu",
  description:
    "Maliyyəci.az MMC — mühasibatlıq, vergi və audit xidmətləri. Biznesinizin maliyyə işlərini peşəkarlara həvalə edin.",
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
      <body>{children}</body>
    </html>
  );
}
