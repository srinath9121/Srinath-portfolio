import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  Certificate,
  Briefcase,
  CheckCircle,
} from "@phosphor-icons/react/dist/ssr";
import { AchievementGallery } from "@/components/achievement-gallery";
import { AchievementPhoto } from "@/components/achievement-photo";
import { Container } from "@/components/container";
import { LiquidGlassCard } from "@/components/ui/liquid-glass";
import { achievements, getAchievement } from "@/config/achievements";
import { createPageMetadata, pageTitle } from "@/lib/metadata";

export async function generateStaticParams() {
  return achievements.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const achievement = getAchievement(slug);
  if (!achievement) return {};
  return createPageMetadata({
    title: pageTitle(achievement.organization),
    description: `${achievement.title} at ${achievement.organization}. ${achievement.periodLong}.`,
    path: `/achievements/${achievement.slug}`,
    image: achievement.image,
  });
}

export default async function AchievementDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const achievement = getAchievement(slug);
  if (!achievement) notFound();

  const hasGallery = Boolean(achievement.gallery?.length);

  const categoryIcon = {
    certification: <Certificate className="size-4 text-sky-400" weight="bold" />,
    fellowship: <Briefcase className="size-4 text-emerald-400" weight="bold" />,
  }[achievement.category];

  return (
    <div className="space-y-10 pb-16 pt-8">
      <Container>
        <Link
          href="/achievements"
          className="inline-flex items-center gap-1.5 text-sm text-secondary transition-colors hover:text-foreground"
        >
          <ArrowLeft className="size-4" />
          Back to achievements
        </Link>

        <LiquidGlassCard
          glowIntensity="sm"
          shadowIntensity="md"
          borderRadius="18px"
          blurIntensity="md"
          className="mt-6"
        >
          {achievement.image && (
            <AchievementPhoto
              achievement={achievement}
              className="aspect-[16/10] w-full sm:aspect-[2/1]"
              priority
            />
          )}

          <div className="space-y-6 p-6 sm:p-8">
            {/* Header info */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border/50 pb-4">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-border/70 bg-muted/60 px-2.5 py-0.5 text-xs font-mono font-medium text-foreground">
                  {categoryIcon}
                  {achievement.categoryLabel}
                </span>
                {achievement.status && (
                  <span className="inline-flex items-center gap-1 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-2.5 py-0.5 text-xs font-mono font-medium text-emerald-500">
                    <CheckCircle className="size-3.5" weight="fill" />
                    {achievement.status}
                  </span>
                )}
              </div>
              <p className="font-mono text-xs text-muted-foreground">
                {achievement.periodLong} · {achievement.year}
              </p>
            </div>

            {/* Core title & metric */}
            <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <p className="font-mono text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  {achievement.organization}
                </p>
                <h1 className="mt-1 text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                  {achievement.title}
                </h1>
                <p className="mt-2 text-sm leading-relaxed text-secondary sm:text-base">
                  {achievement.summary}
                </p>
              </div>

              <div className="flex shrink-0 flex-col items-center justify-center rounded-xl border border-border/70 bg-card/60 p-4 text-center sm:min-w-[120px]">
                <span className="font-mono text-3xl font-black text-foreground">
                  {achievement.metric}
                </span>
                <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                  {achievement.metricUnit}
                </span>
              </div>
            </div>

            {/* Skills */}
            {achievement.skills && achievement.skills.length > 0 && (
              <div>
                <p className="font-mono text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  Core Competencies & Focus Areas
                </p>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {achievement.skills.map((skill) => (
                    <span
                      key={skill}
                      className="inline-flex items-center rounded-md border border-border/60 bg-muted/50 px-2.5 py-1 font-mono text-xs text-foreground"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Detailed syllabus / examination coverage */}
            {achievement.details && achievement.details.length > 0 && (
              <div className="rounded-xl border border-border/50 bg-background/50 p-5">
                <p className="font-mono text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  Coursework & Examination Highlights
                </p>
                <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-secondary">
                  {achievement.details.map((detail, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-emerald-500" />
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </LiquidGlassCard>
      </Container>

      {hasGallery && (
        <Container>
          <h2 className="text-lg font-semibold tracking-tight">Photos</h2>
          <p className="mt-1 text-sm text-secondary">
            Moments from {achievement.organization}.
          </p>
          <AchievementGallery
            images={achievement.gallery!}
            title={achievement.organization}
            className="mt-6"
          />
        </Container>
      )}
    </div>
  );
}
