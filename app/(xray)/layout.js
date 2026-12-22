import localFont from "next/font/local";
import "../globals.css";

// Bundled so builds don't depend on Google Fonts.
const rubik = localFont({
  src: "../fonts/Rubik.woff2",
  weight: "300 900",
  variable: "--font-rubik",
});
const display = localFont({
  src: "../fonts/BricolageGrotesque.woff2",
  weight: "200 800",
  declarations: [{ prop: "font-stretch", value: "75% 100%" }],
  variable: "--font-display",
});
const mono = localFont({
  src: "../fonts/JetBrainsMono.woff2",
  weight: "100 800",
  variable: "--font-mono",
  preload: false,
});

export const metadata = {
  title: "Mohanad Hisham | Full-Stack Developer in Cairo",
  description:
    "Mohanad Hisham is a full-stack developer in Cairo, Egypt. Four live projects in React, Next.js and TypeScript, with the code and an X-ray of how each one works.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="scroll-smooth dark">
      <body
        className={`${rubik.variable} ${display.variable} ${mono.variable} font-sans antialiased leading-relaxed overflow-x-hidden bg-canvas text-ink`}
      >
        {children}
      </body>
    </html>
  );
}
