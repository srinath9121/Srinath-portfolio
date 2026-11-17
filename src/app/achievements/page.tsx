import Link from "next/link";
import { ArrowLeft } from "@phosphor-icons/react/dist/ssr";
import { AchievementsView } from "@/app/achievements/achievements-view";
import { Container } from "@/components/container";
import { achievements } from "@/config/achievements";
import { createPageMetadata, pageTitle } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: pageTitle("Achievements"),
  description: "Academic milestones, proctored national certifications, and fellowships from M Srinath Swamy.",
  path: "/achievements",
});

export default function AchievementsPage() {
  return (
    <div className="space-y-10 pb-16 pt-8">
      <Container>
        <Link
          href="/"
          className="mb-6 inline-flex items-center gap-1.5 text-sm text-secondary transition-colors hover:text-foreground"
        >
          <ArrowLeft className="size-4" />
          Back home
        </Link>
        <div className="flex flex-col gap-2">
          <h1 className="text-3xl font-bold tracking-tight">Achievements & Credentials</h1>
          <p className="max-w-xl text-secondary text-sm sm:text-base">
            National proctored examinations, undergraduate degree milestones, and scholastic honors.
          </p>
        </div>
      </Container>

      <Container>
        <AchievementsView achievements={achievements} />
      </Container>
    </div>
  );
}
