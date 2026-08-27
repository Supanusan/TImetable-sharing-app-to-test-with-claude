import React from "react";
import { Calendar, Layers, Share2, Bookmark } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

interface QuickStatsProps {
  stats: {
    timetables: number;
    classes: number;
    shared: number;
    saved: number;
  };
}

export function QuickStats({ stats }: QuickStatsProps) {
  const statCards = [
    {
      label: "My Timetables",
      value: stats.timetables,
      icon: Calendar,
      description: "Active layouts",
    },
    {
      label: "Scheduled Classes",
      value: stats.classes,
      icon: Layers,
      description: "Across all calendars",
    },
    {
      label: "Shared Publicly",
      value: stats.shared,
      icon: Share2,
      description: "Active links",
    },
    {
      label: "Saved Schedules",
      value: stats.saved,
      icon: Bookmark,
      description: "Favorite timetables",
    },
  ];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      {statCards.map((card) => {
        const Icon = card.icon;
        return (
          <Card key={card.label} className="border bg-card shadow-sm hover:shadow-md transition-shadow">
            <CardContent className="p-5 flex items-center justify-between">
              <div className="space-y-1">
                <p className="text-[10px] uppercase font-bold text-muted-foreground tracking-wider">
                  {card.label}
                </p>
                <p className="text-2xl font-bold tracking-tight">{card.value}</p>
                <p className="text-[10px] text-muted-foreground font-medium">{card.description}</p>
              </div>
              <div className="w-10 h-10 rounded-lg bg-primary/10 text-primary flex items-center justify-center">
                <Icon className="w-5 h-5" />
              </div>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}
