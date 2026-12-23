import Home from "../../components/Home";
import Work from "../../components/Work";
import Backs from "../../components/ideas/Backs";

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
      <Backs />
    </Home>
  );
}
