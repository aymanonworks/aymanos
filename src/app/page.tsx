import { OS } from "@/os/OS";
import { SiteSummary } from "./SiteSummary";

export default function Home() {
  return (
    <main>
      <SiteSummary />
      <OS />
    </main>
  );
}
