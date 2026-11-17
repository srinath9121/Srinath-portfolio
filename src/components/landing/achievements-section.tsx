import Link from "next/link";
import { ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import { AchievementCard } from "@/components/landing/achievement-card";
import { Container } from "@/components/container";
import { SectionHeading } from "@/components/section-heading";
import { achievements } from "@/config/achievements";

export function AchievementsSection({
  limit = 3,
  showAllLink = false,
}: {
  limit?: number;
  showAllLink?: boolean;
}) {
  const items = limit
    ? achievements.filter((item) => item.featured).slice(0, limit)
    : achievements;

  return (
    <Container>
      <div className="mb-4 flex items-end justify-between gap-4">
        <div>
          <SectionHeading title="Achievements & Honors" uppercase className="mb-0" />
          <p className="mt-1 text-xs text-muted-foreground sm:text-sm">
            Proctored national examinations and scholastic milestones.
          </p>
        </div>
        {showAllLink && (
          <Link
            href="/achievements"
            className="inline-flex shrink-0 items-center gap-1 font-mono text-xs uppercase tracking-wider text-secondary transition-colors hover:text-foreground"
          >
            View all ({achievements.length})
            <ArrowUpRight className="size-3.5" />
          </Link>
        )}
      </div>

      <div className="flex flex-col gap-4">
        {items.map((achievement, index) => (
          <AchievementCard
            key={achievement.slug}
            achievement={achievement}
            delay={(index + 1) * 0.05}
          />
        ))}
      </div>
    </Container>
  );
}
