import Switcher from "../components/ideas/Switcher";

// Four test versions of the lower part of the page. Only one will stay.
export const metadata = { robots: { index: false } };

export default function IdeasLayout({ children }) {
  return (
    <div className="pb-20">
      {children}
      <Switcher />
    </div>
  );
}
