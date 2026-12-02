import { MAIN } from "@/data/brands";
import { pageMeta } from "@/lib/seo";
import LegalView from "@/views/LegalView";

export const metadata = pageMeta({ brand: MAIN, title: "Privacy", description: "How Coding Moves handles contact messages, display preferences, and requests about personal information.", path: "/privacy/" });

export default function Page() {
  return <LegalView brand={MAIN} kind="privacy" />;
}
