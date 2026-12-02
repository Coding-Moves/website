import { MAIN } from "@/data/brands";
import { pageMeta } from "@/lib/seo";
import LegalView from "@/views/LegalView";

export const metadata = pageMeta({ brand: MAIN, title: "Terms", description: "Terms for using the Coding Moves website and starting a software project with our team.", path: "/terms/" });

export default function Page() {
  return <LegalView brand={MAIN} kind="terms" />;
}
