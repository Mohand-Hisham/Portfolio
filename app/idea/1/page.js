import Home from "../../components/Home";
import Work from "../../components/Work";
import RedDot from "../../components/ideas/RedDot";

const links = [
  ["work", "Work"],
  ["skills", "Skills"],
  ["about", "About"],
  ["contact", "Contact"],
];

export default function Page() {
  return (
    <Home links={links}>
      <RedDot>
        <Work />
      </RedDot>
    </Home>
  );
}
