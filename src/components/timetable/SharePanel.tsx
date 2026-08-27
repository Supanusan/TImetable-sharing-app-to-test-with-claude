"use client";

import React, { useEffect, useState } from "react";
import { Eye, EyeOff, Loader2 } from "lucide-react";
import QRCode from "qrcode";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { CopyButton } from "@/components/shared/CopyButton";
import { Input } from "@/components/ui/input";

interface SharePanelProps {
  timetable: {
    _id: string;
    shareId: string;
    name: string;
    isPublic: boolean;
  };
  onUpdateVisibility: (isPublic: boolean) => Promise<void>;
}

export function SharePanel({ timetable, onUpdateVisibility }: SharePanelProps) {
  const [isToggling, setIsToggling] = useState(false);
  const [qrCodeUrl, setQrCodeUrl] = useState<string>("");

  const shareUrl = typeof window !== "undefined"
    ? `${window.location.origin}/timetable/${timetable.shareId}`
    : `https://timetablesharing.com/timetable/${timetable.shareId}`;

  // Generate QR Code data URL when sharing state or ID changes
  useEffect(() => {
    if (timetable.isPublic) {
      QRCode.toDataURL(shareUrl, {
        width: 180,
        margin: 2,
        color: {
          dark: "#000000",
          light: "#FFFFFF",
        },
      })
        .then((url: string) => setQrCodeUrl(url))
        .catch(() => {});
    } else {
      setQrCodeUrl("");
    }
  }, [timetable.isPublic, shareUrl]);

  const handleToggle = async (checked: boolean) => {
    setIsToggling(true);
    try {
      await onUpdateVisibility(checked);
    } finally {
      setIsToggling(false);
    }
  };

  return (
    <div className="space-y-6 py-2">
      {/* Visibility Toggle Header */}
      <div className="flex items-center justify-between rounded-xl border p-4 bg-muted/20">
        <div className="space-y-0.5 pr-4">
          <Label className="text-sm font-bold flex items-center gap-1.5">
            {timetable.isPublic ? (
              <>
                <Eye className="w-4 h-4 text-emerald-500" />
                <span>Publicly Shared</span>
              </>
            ) : (
              <>
                <EyeOff className="w-4 h-4 text-muted-foreground" />
                <span>Private (Only You)</span>
              </>
            )}
          </Label>
          <p className="text-xs text-muted-foreground mt-0.5">
            {timetable.isPublic
              ? "Anyone with the link or QR code can view this timetable."
              : "Generate a link to share with classmates and groups."}
          </p>
        </div>
        <div className="shrink-0">
          {isToggling ? (
            <Loader2 className="w-4 h-4 animate-spin text-muted-foreground" />
          ) : (
            <Switch checked={timetable.isPublic} onCheckedChange={handleToggle} />
          )}
        </div>
      </div>

      {timetable.isPublic && (
        <div className="space-y-4 animate-in fade-in slide-in-from-top-2 duration-200">
          {/* Share Link Input */}
          <div className="space-y-1.5">
            <Label htmlFor="shareUrl" className="text-xs font-semibold">Share Link</Label>
            <div className="flex gap-2">
              <Input
                id="shareUrl"
                value={shareUrl}
                readOnly
                className="text-xs font-mono h-9 bg-muted/40"
              />
              <CopyButton value={shareUrl} size="sm" className="h-9 shrink-0">
                Copy
              </CopyButton>
            </div>
          </div>

          {/* QR Code Container */}
          {qrCodeUrl && (
            <div className="flex flex-col items-center justify-center border border-dashed rounded-xl p-4 bg-muted/10">
              <p className="text-[10px] uppercase font-bold text-muted-foreground tracking-wider mb-3">
                Scan to Import schedule
              </p>
              <div className="bg-white p-2 rounded-lg border shadow-sm">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={qrCodeUrl}
                  alt="Timetable QR Code"
                  className="w-36 h-36 select-none"
                  draggable={false}
                />
              </div>
              <p className="text-[9px] text-muted-foreground text-center max-w-[200px] mt-2.5">
                Students can scan this QR code using their phone camera to copy classes.
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
