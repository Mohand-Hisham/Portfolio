import { flyDot, isCalm, middleOf, ringAt } from "./flyDot";

// Where the browser shows its downloads. A page can't see its toolbar, so this
// is the closest point on the edge of the page, and the way out of it.
const findDownloads = () => {
  const width = document.documentElement.clientWidth;
  if (/iPhone|iPod/.test(navigator.userAgent)) return { edge: [width / 2, window.innerHeight], out: 12 };
  if (/Android/.test(navigator.userAgent)) return { edge: [width / 2, 0], out: -12 };
  return { edge: [width - 100, 0], out: -12 };
};

/** The browser downloads the file by itself. The dot only shows where it went. */
const DownloadCV = ({ className = "" }) => {
  const fly = async ({ currentTarget }) => {
    if (isCalm()) return;
    const from = middleOf(currentTarget);
    const { edge, out } = findDownloads();
    // Sideways first, then straight into the edge.
    await flyDot(from, [edge[0], edge[1] + out], [edge[0], from[1]], 1000);
    ringAt(edge);
  };

  return (
    <a href="/Mohanad-Hisham-CV.pdf" download onClick={fly} className={`btn btn-line ${className}`}>
      Download CV
    </a>
  );
};

export default DownloadCV;
