import Image from "next/image";
import { assets } from "@/assets/assets";

const Footers = ({ isDarkMode }) => (
  <footer className="wrap">
    <div className="flex flex-col gap-6 border-t border-line py-8 sm:flex-row sm:items-center sm:justify-between">
      <Image
        src={isDarkMode ? assets.logo_dark : assets.logo}
        alt="Mohanad Hisham"
        className="w-28 mix-blend-multiply dark:mix-blend-normal"
      />
      <p className="text-sm text-muted">
        © 2026 Mohanad Hisham. All rights reserved.
      </p>
      <ul className="flex gap-6 font-medium">
        <li>
          <a
            href="https://github.com/Mohand-Hisham"
            target="_blank"
            rel="noopener noreferrer"
            className="py-2 text-muted transition-colors hover:text-ink"
          >
            GitHub
          </a>
        </li>
        <li>
          <a
            href="https://www.linkedin.com/in/mohand-hisham/"
            target="_blank"
            rel="noopener noreferrer"
            className="py-2 text-muted transition-colors hover:text-ink"
          >
            LinkedIn
          </a>
        </li>
      </ul>
    </div>
  </footer>
);

export default Footers;
