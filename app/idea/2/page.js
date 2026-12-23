import Home from "../../components/Home";
import Work from "../../components/Work";
import Pile from "../../components/ideas/Pile";

const links = [
  ["work", "Work"],
  ["skills", "Skills"],
  ["about", "About"],
  ["contact", "Contact"],
];

export default function Page() {
  return (
    <Home links={links}>
      <Work />
      <Pile />
    </Home>
  );
}
