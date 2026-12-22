import localFont from "next/font/local";
import "./globals.css";

// Bundled so builds don't depend on Google Fonts.
const outfit = localFont({
  src: "./fonts/Outfit.woff2",
  weight: "100 900",
});
const ovo = localFont({
  src: "./fonts/Ovo.woff2",
  weight: "400",
  adjustFontFallback: "Times New Roman",
});

const mono = localFont({
  src: "./fonts/JetBrainsMono.woff2",
  weight: "100 800",
  variable: "--font-mono",
  preload: false,
});

export const metadata = {
  title: "Mohanad Hisham | Full-Stack Developer (React, Next.js, Node.js)",
  description:
    "Portfolio of Mohanad Hisham, a full-stack developer in Cairo, Egypt, building web applications with React, Next.js, Node.js and MongoDB.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="scroll-smooth dark">
      <body
        className={`${outfit.className} ${ovo.className} ${mono.variable} antialiased leading-8 overflow-x-hidden dark:bg-darkTheme dark:text-white`}
      >
        {children}
      </body>
    </html>
  );
}
