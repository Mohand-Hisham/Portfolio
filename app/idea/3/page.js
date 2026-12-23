import Home from "../../components/Home";
import Work from "../../components/Work";
import Ask from "../../components/ideas/Ask";

const links = [
  ["work", "Work"],
  ["skills", "Ask me"],
  ["contact", "Contact"],
];

export default function Page() {
  return (
    <Home links={links}>
      <Work />
      <Ask />
    </Home>
  );
}
