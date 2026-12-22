import { readFile } from "node:fs/promises";
import path from "node:path";
import Home from "../components/Home";

// The hero's X-ray lens shows the hero's own source code. The page is static,
// so this file is read once, at build time.
export default async function Page() {
  const heroSource = await readFile(
    path.join(process.cwd(), "app/components/Header.jsx"),
    "utf8",
  );
  return <Home heroSource={heroSource} />;
}
