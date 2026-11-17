"use client";

import { useState } from "react";
import {
  Certificate,
  Briefcase,
  Sparkle,
} from "@phosphor-icons/react";
import { AchievementCard } from "@/components/landing/achievement-card";
import { LiquidGlassCard } from "@/components/ui/liquid-glass";
import type { Achievement, AchievementCategory } from "@/config/achievements";
import { cn } from "@/lib/utils";

type FilterType = "all" | AchievementCategory;

export function AchievementsView({
  achievements,
}: {
  achievements: Achievement[];
}) {
  const [activeFilter, setActiveFilter] = useState<FilterType>("all");

  const filteredItems =
    activeFilter === "all"
      ? achievements
      : achievements.filter((item) => item.category === activeFilter);

  const filterCounts = {
    all: achievements.length,
    certification: achievements.filter((item) => item.category === "certification").length,
    fellowship: achievements.filter((item) => item.category === "fellowship").length,
  };

  return (
    <div className="space-y-8">
      {/* High-Level Executive Metrics Banner */}
      <LiquidGlassCard
        glowIntensity="sm"
        shadowIntensity="md"
        borderRadius="18px"
        blurIntensity="md"
        className="p-5 sm:p-6"
      >
        <div className="mb-4 flex items-center gap-2 border-b border-border/50 pb-3">
          <Sparkle className="size-4 text-emerald-500" weight="fill" />
          <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            Credential Overview
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 sm:gap-4">
          <div className="rounded-xl border border-border/60 bg-background/50 p-3.5">
            <div className="flex items-center gap-1.5 text-sky-400">
              <Certificate className="size-3.5" weight="bold" />
              <span className="font-mono text-[11px] font-semibold uppercase tracking-wider">
                Data Analytics
              </span>
            </div>
            <p className="mt-1 font-mono text-xl font-black text-foreground sm:text-2xl">
              12-Week
            </p>
            <p className="text-[11px] text-muted-foreground">
              NPTEL Swayam · Proctored Exam
            </p>
          </div>

          <div className="rounded-xl border border-border/60 bg-background/50 p-3.5">
            <div className="flex items-center gap-1.5 text-sky-400">
              <Certificate className="size-3.5" weight="bold" />
              <span className="font-mono text-[11px] font-semibold uppercase tracking-wider">
                Machine Learning
              </span>
            </div>
            <p className="mt-1 font-mono text-xl font-black text-foreground sm:text-2xl">
              12-Week
            </p>
            <p className="text-[11px] text-muted-foreground">
              NPTEL Swayam · Proctored Exam
            </p>
          </div>

          <div className="rounded-xl border border-border/60 bg-background/50 p-3.5">
            <div className="flex items-center gap-1.5 text-emerald-400">
              <Briefcase className="size-3.5" weight="bold" />
              <span className="font-mono text-[11px] font-semibold uppercase tracking-wider">
                Fellowship
              </span>
            </div>
            <p className="mt-1 font-mono text-xl font-black text-foreground sm:text-2xl">
              UNP Education
            </p>
            <p className="text-[11px] text-muted-foreground">
              Data Science & ML Practicum
            </p>
          </div>
        </div>
      </LiquidGlassCard>

      {/* Filter Tabs */}
      <div className="flex flex-wrap items-center gap-2 border-b border-border/60 pb-3">
        <button
          onClick={() => setActiveFilter("all")}
          className={cn(
            "rounded-lg px-3 py-1.5 font-mono text-xs font-medium transition-colors",
            activeFilter === "all"
              ? "bg-foreground text-background"
              : "bg-muted/50 text-secondary hover:bg-muted hover:text-foreground",
          )}
        >
          All ({filterCounts.all})
        </button>

        <button
          onClick={() => setActiveFilter("certification")}
          className={cn(
            "inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 font-mono text-xs font-medium transition-colors",
            activeFilter === "certification"
              ? "bg-foreground text-background"
              : "bg-muted/50 text-secondary hover:bg-muted hover:text-foreground",
          )}
        >
          <Certificate className="size-3.5" />
          National Certifications ({filterCounts.certification})
        </button>

        <button
          onClick={() => setActiveFilter("fellowship")}
          className={cn(
            "inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 font-mono text-xs font-medium transition-colors",
            activeFilter === "fellowship"
              ? "bg-foreground text-background"
              : "bg-muted/50 text-secondary hover:bg-muted hover:text-foreground",
          )}
        >
          <Briefcase className="size-3.5" />
          Fellowships ({filterCounts.fellowship})
        </button>
      </div>

      {/* Achievement Cards Grid */}
      <div className="flex flex-col gap-4">
        {filteredItems.map((achievement, index) => (
          <AchievementCard
            key={achievement.slug}
            achievement={achievement}
            delay={index * 0.05}
          />
        ))}
      </div>
    </div>
  );
}
