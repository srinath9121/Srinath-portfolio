"use client";

import { useState } from "react";
import Link from "next/link";
import {
  CaretDown,
  Certificate,
  Briefcase,
  CheckCircle,
} from "@phosphor-icons/react";
import { LiquidGlassCard } from "@/components/ui/liquid-glass";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import type { Achievement } from "@/config/achievements";
import { cn } from "@/lib/utils";

export function AchievementCard({
  achievement,
  linkToDetail = false,
  delay = 0,
}: {
  achievement: Achievement;
  showPhoto?: boolean;
  linkToDetail?: boolean;
  delay?: number;
}) {
  const [isOpen, setIsOpen] = useState(false);
  const hasDetails = Boolean(achievement.details?.length);
  const detailHref = `/achievements/${achievement.slug}`;

  const categoryIcon = {
    certification: <Certificate className="size-3.5 text-sky-400" weight="bold" />,
    fellowship: <Briefcase className="size-3.5 text-emerald-400" weight="bold" />,
  }[achievement.category];

  const categoryBadgeStyles = {
    certification: "border-sky-500/25 bg-sky-500/10 text-sky-400 dark:text-sky-300",
    fellowship: "border-emerald-500/25 bg-emerald-500/10 text-emerald-500 dark:text-emerald-300",
  }[achievement.category];

  return (
    <LiquidGlassCard
      glowIntensity="sm"
      shadowIntensity="md"
      borderRadius="16px"
      blurIntensity="md"
      className="animate-in-up-on-view transition-all duration-200 hover:border-border"
      style={{ animationDelay: `${delay}s` }}
    >
      <div className="p-5 sm:p-6">
        {/* Top meta strip */}
        <div className="flex flex-wrap items-center justify-between gap-2.5 border-b border-border/50 pb-3.5">
          <div className="flex flex-wrap items-center gap-2">
            <span
              className={cn(
                "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-medium tracking-wide",
                categoryBadgeStyles,
              )}
            >
              {categoryIcon}
              <span>{achievement.categoryLabel}</span>
            </span>

            {achievement.status && (
              <span className="inline-flex items-center gap-1 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-2 py-0.5 text-[10px] font-mono font-medium text-emerald-500 dark:text-emerald-400">
                <CheckCircle className="size-3" weight="fill" />
                {achievement.status}
              </span>
            )}
          </div>

          <div className="flex items-center gap-2 font-mono text-xs text-muted-foreground">
            <span className="font-semibold text-foreground">{achievement.year}</span>
            <span className="text-border">/</span>
            <span className="hidden sm:inline">{achievement.periodLong}</span>
            <span className="sm:hidden">{achievement.periodShort}</span>
          </div>
        </div>

        {/* Main Content Body */}
        <div className="mt-4 flex flex-col gap-4 sm:flex-row sm:items-start sm:gap-5">
          {/* Visual Stat / Metric Box */}
          <div className="flex shrink-0 items-center justify-between rounded-xl border border-border/70 bg-card/60 p-3 sm:w-32 sm:flex-col sm:justify-center sm:p-3.5 sm:text-center">
            <span className="font-mono text-xl font-black tracking-tight text-foreground whitespace-nowrap sm:text-2xl">
              {achievement.metric}
            </span>
            <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-muted-foreground whitespace-nowrap">
              {achievement.metricUnit}
            </span>
          </div>

          {/* Core Info */}
          <div className="min-w-0 flex-1 space-y-2">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  {achievement.organization}
                </h3>
              </div>
              <h4 className="mt-0.5 text-lg font-bold tracking-tight text-foreground sm:text-xl">
                {linkToDetail ? (
                  <Link
                    href={detailHref}
                    className="transition-colors hover:text-primary"
                  >
                    {achievement.title}
                  </Link>
                ) : (
                  achievement.title
                )}
              </h4>
            </div>

            <p className="text-sm leading-relaxed text-secondary">
              {achievement.summary}
            </p>

            {/* Skills / Focus areas tags */}
            {achievement.skills && achievement.skills.length > 0 && (
              <div className="flex flex-wrap gap-1.5 pt-1">
                {achievement.skills.map((skill) => (
                  <span
                    key={skill}
                    className="inline-flex items-center rounded-md border border-border/60 bg-muted/40 px-2 py-0.5 font-mono text-[11px] text-secondary"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Expandable Coursework / Examination Breakdown */}
        {hasDetails && (
          <Collapsible open={isOpen} onOpenChange={setIsOpen} className="mt-4">
            <div className="border-t border-border/40 pt-3">
              <CollapsibleTrigger
                className="group/trigger inline-flex w-full items-center justify-between rounded-lg px-2 py-1.5 text-xs font-medium text-secondary transition-colors hover:bg-muted/40 hover:text-foreground"
                aria-label="Toggle examination and coursework details"
              >
                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider">
                  Detailed Syllabus & Examination Coverage
                </span>
                <span className="inline-flex items-center gap-1 text-[11px]">
                  <span>{isOpen ? "Hide details" : "View breakdown"}</span>
                  <CaretDown
                    className={cn(
                      "size-3.5 transition-transform duration-200",
                      isOpen && "rotate-180",
                    )}
                  />
                </span>
              </CollapsibleTrigger>

              <CollapsibleContent className="mt-3 space-y-2 rounded-xl border border-border/50 bg-background/50 p-4 text-xs leading-relaxed text-secondary sm:text-[13px]">
                {achievement.details?.map((detail, idx) => (
                  <div key={idx} className="flex items-start gap-2.5">
                    <span className="mt-1 size-1.5 shrink-0 rounded-full bg-emerald-500/70" />
                    <span>{detail}</span>
                  </div>
                ))}
              </CollapsibleContent>
            </div>
          </Collapsible>
        )}
      </div>
    </LiquidGlassCard>
  );
}
