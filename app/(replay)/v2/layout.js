import localFont from "next/font/local";
import "./player.css";

const sans = localFont({
  src: "../../fonts/Figtree.woff2",
  weight: "300 900",
  variable: "--sans",
});
const mono = localFont({
  src: "../../fonts/JetBrainsMono.woff2",
  weight: "100 800",
  variable: "--mono",
});

export const metadata = {
  title: "Mohanad Hisham | Full-Stack Developer in Cairo",
  description:
    "A portfolio that builds itself: from raw data to the finished page, one CSS rule at a time.",
  // A test version, so search engines should skip it.
  robots: { index: false },
};

export default function ReplayLayout({ children }) {
  return (
    <html lang="en" className={`${sans.variable} ${mono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
