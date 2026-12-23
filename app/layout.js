import localFont from "next/font/local";
import "./globals.css";

// Bundled so builds don't depend on Google Fonts.
const archivo = localFont({
  src: "./fonts/Archivo.woff2",
  weight: "100 900",
  declarations: [{ prop: "font-stretch", value: "62% 125%" }],
  variable: "--font-archivo",
});
const mono = localFont({
  src: "./fonts/JetBrainsMono.woff2",
  weight: "100 800",
  variable: "--font-mono",
  preload: false,
});

export const metadata = {
  title: "Mohanad Hisham | Full-Stack Developer in Cairo",
  description:
    "Mohanad Hisham is a full-stack developer in Cairo, Egypt. Four live projects in React, Next.js and TypeScript, with the code and a diagram of how each one works.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="scroll-smooth dark">
      <body
        className={`${archivo.variable} ${mono.variable} font-sans antialiased leading-relaxed overflow-x-hidden bg-canvas text-ink`}
      >
        {children}
      </body>
    </html>
  );
}
