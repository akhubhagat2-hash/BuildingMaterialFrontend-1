import { useLocation } from "react-router-dom";
import Steeltable from "../Steeltable";

export default function LiveSearch() {
  const location = useLocation();
  const params = new URLSearchParams(location.search);
  const query = params.get("q") || "";

  return <Steeltable searchQuery={query} />;
}