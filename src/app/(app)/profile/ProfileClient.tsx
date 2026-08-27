"use client";

import React, { useState, useEffect } from "react";
import {
  User as UserIcon,
  GraduationCap,
  Calendar,
  Share2,
  Bookmark,
  Building2,
  BookmarkIcon,
  Loader2,
  Camera,
} from "lucide-react";
import { updateProfile, updateAvatar, uploadAvatarToCloudinary } from "@/actions/profile.actions";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

interface ProfileClientProps {
  user: any;
  stats: {
    timetables: number;
    shared: number;
    saved: number;
  };
}

export function ProfileClient({ user, stats }: ProfileClientProps) {
  const { toast } = useToast();
  const [mounted, setMounted] = useState(false);

  const [isLoading, setIsLoading] = useState(false);
  const [isAvatarLoading, setIsAvatarLoading] = useState(false);

  // Form states
  const [name, setName] = useState(user.name);
  const [university, setUniversity] = useState(user.university || "");
  const [faculty, setFaculty] = useState(user.faculty || "");
  const [department, setDepartment] = useState(user.department || "");
  const [academicYear, setAcademicYear] = useState(user.academicYear || "");

  // paste avatar state
  const [avatarInput, setAvatarInput] = useState("");
  const [showAvatarUrlInput, setShowAvatarUrlInput] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const initials = user.name
    ?.split(" ")
    .map((n: string) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);

  if (!mounted) {
    return (
      <div className="space-y-6 max-w-3xl mx-auto">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Academic Profile</h1>
          <p className="text-xs text-muted-foreground mt-0.5 animate-pulse">
            Loading profile...
          </p>
        </div>
      </div>
    );
  }

  const handleProfileSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    setIsLoading(true);
    try {
      await updateProfile({
        name,
        university,
        faculty,
        department,
        academicYear,
      });
      toast({
        title: "Profile updated",
        description: "Successfully saved your profile settings.",
      });
    } catch (err: any) {
      toast({
        variant: "destructive",
        title: "Update failed",
        description: err.message || "Failed to update profile settings.",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleAvatarUrlSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!avatarInput.trim()) return;

    setIsAvatarLoading(true);
    try {
      await updateAvatar(avatarInput);
      toast({
        title: "Avatar updated",
        description: "Successfully updated profile image.",
      });
      setShowAvatarUrlInput(false);
      setAvatarInput("");
    } catch (err: any) {
      toast({
        variant: "destructive",
        title: "Update failed",
        description: "Failed to update avatar image.",
      });
    } finally {
      setIsAvatarLoading(false);
    }
  };

  // Upload image to Cloudinary via server action, store only the CDN URL
  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Check size limit: 2MB
    if (file.size > 2 * 1024 * 1024) {
      toast({
        variant: "destructive",
        title: "File too large",
        description: "Image size must be less than 2MB.",
      });
      return;
    }

    setIsAvatarLoading(true);
    const reader = new FileReader();
    reader.onloadend = async () => {
      try {
        const base64DataUrl = reader.result as string;
        // Upload to Cloudinary via server action — only the CDN URL is stored in DB
        await uploadAvatarToCloudinary(base64DataUrl);
        toast({
          title: "Avatar updated",
          description: "Successfully updated profile image.",
        });
      } catch (err: any) {
        toast({
          variant: "destructive",
          title: "Upload failed",
          description: err.message || "Could not upload image. Check Cloudinary configuration.",
        });
      } finally {
        setIsAvatarLoading(false);
      }
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="space-y-6 max-w-3xl mx-auto">
      {/* Title */}
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Academic Profile</h1>
        <p className="text-xs text-muted-foreground mt-0.5">
          View your timetable activity and edit academic credentials.
        </p>
      </div>

      {/* Main card */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Left column: Avatar & stats */}
        <div className="md:col-span-1 space-y-6">
          <Card className="border shadow-sm">
            <CardContent className="p-6 flex flex-col items-center text-center space-y-4">
              {/* Avatar block */}
              <div className="relative group">
                <Avatar className="w-24 h-24 border bg-muted">
                  <AvatarImage src={user.image} alt={user.name} />
                  <AvatarFallback className="text-2xl font-bold bg-primary/10 text-primary">
                    {initials}
                  </AvatarFallback>
                </Avatar>

                {/* Hover trigger for uploads */}
                <label className="absolute inset-0 bg-black/60 rounded-full flex items-center justify-center text-white opacity-0 group-hover:opacity-100 cursor-pointer transition-opacity">
                  {isAvatarLoading ? (
                    <Loader2 className="w-5 h-5 animate-spin" />
                  ) : (
                    <Camera className="w-5 h-5" />
                  )}
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleFileChange}
                    className="hidden"
                    disabled={isAvatarLoading}
                  />
                </label>
              </div>

              <div>
                <h3 className="text-base font-bold text-foreground truncate max-w-[200px]">
                  {user.name}
                </h3>
                <p className="text-xs text-muted-foreground truncate max-w-[200px]">
                  {user.email}
                </p>
              </div>

              {/* Paste URL option button */}
              <Button
                variant="ghost"
                size="sm"
                className="text-[10px] h-7 px-2.5 font-bold"
                onClick={() => setShowAvatarUrlInput(!showAvatarUrlInput)}
              >
                Paste Image Link
              </Button>

              {showAvatarUrlInput && (
                <form onSubmit={handleAvatarUrlSubmit} className="w-full space-y-2 animate-in fade-in duration-200">
                  <Input
                    placeholder="https://example.com/avatar.jpg"
                    value={avatarInput}
                    onChange={(e) => setAvatarInput(e.target.value)}
                    className="h-8 text-[11px]"
                    required
                  />
                  <Button size="sm" className="w-full h-8 text-[10px] font-semibold" disabled={isAvatarLoading}>
                    {isAvatarLoading && <Loader2 className="w-3.5 h-3.5 mr-1.5 animate-spin" />}
                    Save Image Link
                  </Button>
                </form>
              )}
            </CardContent>
          </Card>

          {/* Stats counts */}
          <Card className="border shadow-sm">
            <CardContent className="p-4 divide-y divide-border/60 text-xs font-semibold">
              <div className="flex justify-between py-2.5 items-center">
                <span className="flex items-center gap-2 text-muted-foreground">
                  <Calendar className="w-4 h-4" /> Timetables
                </span>
                <span>{stats.timetables}</span>
              </div>
              <div className="flex justify-between py-2.5 items-center">
                <span className="flex items-center gap-2 text-muted-foreground">
                  <Share2 className="w-4 h-4" /> Public Links
                </span>
                <span>{stats.shared}</span>
              </div>
              <div className="flex justify-between py-2.5 items-center">
                <span className="flex items-center gap-2 text-muted-foreground">
                  <Bookmark className="w-4 h-4" /> Saved Shortcuts
                </span>
                <span>{stats.saved}</span>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Right column: Edit Details Form */}
        <div className="md:col-span-2">
          <Card className="border shadow-sm">
            <CardHeader>
              <CardTitle>Academic Settings</CardTitle>
              <CardDescription>
                Customize university credentials displayed on public shared links.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleProfileSubmit} className="space-y-4">
                <div className="space-y-1.5">
                  <Label htmlFor="profileName">Full Name</Label>
                  <Input
                    id="profileName"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <Label htmlFor="profileUniv">University</Label>
                    <Input
                      id="profileUniv"
                      value={university}
                      onChange={(e) => setUniversity(e.target.value)}
                      placeholder="MIT"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <Label htmlFor="profileFaculty">Faculty</Label>
                    <Input
                      id="profileFaculty"
                      value={faculty}
                      onChange={(e) => setFaculty(e.target.value)}
                      placeholder="Engineering"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <Label htmlFor="profileDept">Department</Label>
                    <Input
                      id="profileDept"
                      value={department}
                      onChange={(e) => setDepartment(e.target.value)}
                      placeholder="Computer Science"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <Label htmlFor="profileYear">Academic Year</Label>
                    <Input
                      id="profileYear"
                      value={academicYear}
                      onChange={(e) => setAcademicYear(e.target.value)}
                      placeholder="e.g. 2026/2027"
                    />
                  </div>
                </div>

                <div className="pt-2 flex justify-end">
                  <Button type="submit" disabled={isLoading} className="font-semibold text-xs h-9 shadow-sm">
                    {isLoading && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
                    Save Details
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
