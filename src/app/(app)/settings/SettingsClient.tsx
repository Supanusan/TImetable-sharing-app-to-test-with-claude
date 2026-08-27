"use client";

import React, { useState, useEffect } from "react";
import { useTheme } from "next-themes";
import { Moon, Sun, Monitor, Lock, Bell, Shield, Loader2, Eye, EyeOff } from "lucide-react";
import { authClient } from "@/lib/auth-client";
import { updatePrivacySettings } from "@/actions/profile.actions";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Separator } from "@/components/ui/separator";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

interface SettingsClientProps {
  user: {
    id: string;
    name: string;
    email: string;
    isPublicProfile?: boolean;
  };
}

export function SettingsClient({ user }: SettingsClientProps) {
  const { theme, setTheme } = useTheme();
  const { toast } = useToast();
  const [mounted, setMounted] = useState(false);

  // Privacy
  const [isPublicProfile, setIsPublicProfile] = useState(user.isPublicProfile ?? false);
  const [isSavingPrivacy, setIsSavingPrivacy] = useState(false);

  // Security - Change Password
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showCurrentPw, setShowCurrentPw] = useState(false);
  const [showNewPw, setShowNewPw] = useState(false);
  const [isChangingPassword, setIsChangingPassword] = useState(false);

  const handlePrivacyToggle = async (checked: boolean) => {
    setIsPublicProfile(checked);
    setIsSavingPrivacy(true);
    try {
      await updatePrivacySettings({ isPublicProfile: checked });
      toast({
        title: "Privacy updated",
        description: checked
          ? "Your profile is now public."
          : "Your profile is now private.",
      });
    } catch (err) {
      setIsPublicProfile(!checked); // revert
      toast({
        variant: "destructive",
        title: "Update failed",
        description: "Could not update privacy settings.",
      });
    } finally {
      setIsSavingPrivacy(false);
    }
  };

  const handlePasswordChange = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!newPassword || newPassword.length < 8) {
      toast({ variant: "destructive", title: "Invalid password", description: "New password must be at least 8 characters." });
      return;
    }
    if (newPassword !== confirmPassword) {
      toast({ variant: "destructive", title: "Passwords don't match", description: "New password and confirmation must match." });
      return;
    }

    setIsChangingPassword(true);
    try {
      await authClient.changePassword({
        currentPassword,
        newPassword,
        fetchOptions: {
          onSuccess: () => {
            toast({
              title: "Password updated",
              description: "Your password has been successfully changed.",
            });
            setCurrentPassword("");
            setNewPassword("");
            setConfirmPassword("");
            setIsChangingPassword(false);
          },
          onError: (ctx) => {
            toast({
              variant: "destructive",
              title: "Password change failed",
              description: ctx.error.message || "Incorrect current password.",
            });
            setIsChangingPassword(false);
          },
        },
      });
    } catch (err) {
      toast({ variant: "destructive", title: "Error", description: "Unexpected error occurred." });
      setIsChangingPassword(false);
    }
  };

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <div className="space-y-6 max-w-2xl mx-auto">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Settings</h1>
          <p className="text-xs text-muted-foreground mt-0.5 animate-pulse">
            Loading settings...
          </p>
        </div>
      </div>
    );
  }

  const themeOptions = [
    { id: "light", label: "Light", Icon: Sun },
    { id: "dark", label: "Dark", Icon: Moon },
    { id: "system", label: "System", Icon: Monitor },
  ];

  return (
    <div className="space-y-6 max-w-2xl mx-auto">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Settings</h1>
        <p className="text-xs text-muted-foreground mt-0.5">
          Manage your appearance, privacy, and account security preferences.
        </p>
      </div>

      {/* Appearance */}
      <section className="border rounded-xl bg-card shadow-sm overflow-hidden">
        <div className="px-5 py-4 border-b bg-muted/20 flex items-center gap-2">
          <Monitor className="w-4 h-4 text-muted-foreground" />
          <h2 className="text-sm font-bold tracking-tight">Appearance</h2>
        </div>
        <div className="p-5 space-y-4">
          <div>
            <Label className="text-xs font-semibold mb-2 block">Theme</Label>
            <div className="flex gap-2">
              {themeOptions.map(({ id, label, Icon }) => (
                <button
                  key={id}
                  onClick={() => setTheme(id)}
                  className={cn(
                    "flex-1 flex flex-col items-center gap-2 p-3 rounded-lg border text-xs font-semibold transition-all",
                    mounted && theme === id
                      ? "border-primary bg-primary/10 text-primary"
                      : "border-border bg-muted/20 text-muted-foreground hover:text-foreground hover:bg-muted/40"
                  )}
                >
                  <Icon className="w-5 h-5" />
                  {label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Privacy */}
      <section className="border rounded-xl bg-card shadow-sm overflow-hidden">
        <div className="px-5 py-4 border-b bg-muted/20 flex items-center gap-2">
          <Shield className="w-4 h-4 text-muted-foreground" />
          <h2 className="text-sm font-bold tracking-tight">Privacy</h2>
        </div>
        <div className="p-5 space-y-4">
          <div className="flex items-center justify-between">
            <div className="space-y-0.5 pr-6">
              <Label className="text-sm font-semibold flex items-center gap-1.5">
                {isPublicProfile ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
                Public Profile
              </Label>
              <p className="text-[11px] text-muted-foreground leading-relaxed">
                Allow your name and university to be shown on public timetable pages you share.
              </p>
            </div>
            {isSavingPrivacy ? (
              <Loader2 className="w-4 h-4 animate-spin text-muted-foreground shrink-0" />
            ) : (
              <Switch checked={isPublicProfile} onCheckedChange={handlePrivacyToggle} />
            )}
          </div>
        </div>
      </section>

      {/* Security */}
      <section className="border rounded-xl bg-card shadow-sm overflow-hidden">
        <div className="px-5 py-4 border-b bg-muted/20 flex items-center gap-2">
          <Lock className="w-4 h-4 text-muted-foreground" />
          <h2 className="text-sm font-bold tracking-tight">Security</h2>
        </div>
        <div className="p-5">
          <form onSubmit={handlePasswordChange} className="space-y-4">
            <p className="text-xs text-muted-foreground">
              Update your account password. You will remain logged in on this device after saving.
            </p>

            <div className="space-y-1.5">
              <Label htmlFor="currentPw">Current Password</Label>
              <div className="relative">
                <Input
                  id="currentPw"
                  type={showCurrentPw ? "text" : "password"}
                  value={currentPassword}
                  onChange={(e) => setCurrentPassword(e.target.value)}
                  placeholder="••••••••"
                  className="pr-10"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowCurrentPw(!showCurrentPw)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                  tabIndex={-1}
                >
                  {showCurrentPw ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="newPw">New Password</Label>
              <div className="relative">
                <Input
                  id="newPw"
                  type={showNewPw ? "text" : "password"}
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  placeholder="••••••••"
                  className="pr-10"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowNewPw(!showNewPw)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                  tabIndex={-1}
                >
                  {showNewPw ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="confirmPw">Confirm New Password</Label>
              <Input
                id="confirmPw"
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="••••••••"
                required
              />
            </div>

            <div className="flex justify-end">
              <Button type="submit" disabled={isChangingPassword} size="sm" className="font-semibold text-xs h-9 shadow-sm">
                {isChangingPassword && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
                Update Password
              </Button>
            </div>
          </form>
        </div>
      </section>

      {/* Danger Zone */}
      <section className="border border-destructive/30 rounded-xl bg-card shadow-sm overflow-hidden">
        <div className="px-5 py-4 border-b border-destructive/20 bg-destructive/5 flex items-center gap-2">
          <Bell className="w-4 h-4 text-destructive/70" />
          <h2 className="text-sm font-bold tracking-tight text-destructive/80">Danger Zone</h2>
        </div>
        <div className="p-5 flex items-center justify-between">
          <div className="space-y-0.5 pr-6">
            <Label className="text-sm font-semibold">Sign Out</Label>
            <p className="text-[11px] text-muted-foreground">
              Log out of your current session on this device.
            </p>
          </div>
          <Button
            variant="outline"
            size="sm"
            className="text-xs font-semibold border-destructive/30 text-destructive hover:bg-destructive/10 hover:text-destructive shrink-0"
            onClick={async () => {
              await authClient.signOut({
                fetchOptions: { onSuccess: () => { window.location.href = "/"; } },
              });
            }}
          >
            Sign Out
          </Button>
        </div>
      </section>
    </div>
  );
}
