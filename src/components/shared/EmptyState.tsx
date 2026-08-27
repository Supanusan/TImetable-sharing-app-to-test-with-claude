import React from "react";
import Link from "next/link";
import { FolderOpen } from "lucide-react";
import { Button } from "@/components/ui/button";

interface EmptyStateProps {
  title: string;
  description: string;
  actionText?: string;
  onAction?: () => void;
  href?: string;
  icon?: React.ReactNode;
}

export function EmptyState({
  title,
  description,
  actionText,
  onAction,
  href,
  icon,
}: EmptyStateProps) {
  const renderButton = () => {
    if (!actionText) return null;

    if (href) {
      return (
        <Link href={href}>
          <Button size="sm" className="font-semibold text-xs h-9 shadow-sm">
            {actionText}
          </Button>
        </Link>
      );
    }

    if (onAction) {
      return (
        <Button onClick={onAction} size="sm" className="font-semibold text-xs h-9 shadow-sm">
          {actionText}
        </Button>
      );
    }

    return null;
  };

  return (
    <div className="flex flex-col items-center justify-center text-center p-8 md:p-12 rounded-xl border border-dashed border-border bg-card/50 transition-colors">
      <div className="flex items-center justify-center w-12 h-12 rounded-lg bg-muted text-muted-foreground mb-4">
        {icon || <FolderOpen className="w-6 h-6" />}
      </div>
      <h3 className="text-sm font-bold tracking-tight text-foreground mb-1">{title}</h3>
      <p className="text-xs text-muted-foreground max-w-sm mb-5 leading-relaxed">{description}</p>
      {renderButton()}
    </div>
  );
}
