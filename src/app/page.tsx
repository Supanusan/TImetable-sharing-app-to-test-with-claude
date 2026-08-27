"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  CalendarDays,
  Share2,
  Compass,
  ArrowRight,
  Sparkles,
  Lock,
  Search,
  Copy,
  Layout,
  Smartphone,
  CheckCircle2,
  GraduationCap,
} from "lucide-react";
import { Button } from "@/components/ui/button";

const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" as any } },
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

export default function LandingPage() {
  return (
    <div className="flex flex-col min-h-screen bg-background selection:bg-primary/10">
      {/* Header */}
      <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/80 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
              <GraduationCap className="w-5 h-5 text-primary-foreground" />
            </div>
            <span className="font-semibold text-base tracking-tight">Timetable</span>
          </div>

          <nav className="hidden md:flex items-center gap-8">
            <a href="#features" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Features</a>
            <a href="#how-it-works" className="text-sm text-muted-foreground hover:text-foreground transition-colors">How it works</a>
            <a href="#benefits" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Benefits</a>
          </nav>

          <div className="flex items-center gap-3">
            <Link href="/login">
              <Button variant="ghost" size="sm">Sign In</Button>
            </Link>
            <Link href="/register">
              <Button size="sm" className="shadow-sm">Get Started</Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative py-20 lg:py-32 overflow-hidden">
        {/* Subtle decorative background light */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-primary/5 blur-[120px] rounded-full pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="flex flex-col items-center max-w-3xl mx-auto"
          >
            <motion.div
              variants={fadeInUp}
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-primary/20 bg-primary/5 text-xs font-semibold text-primary mb-6"
            >
              <Sparkles className="w-3.5 h-3.5" /> Built for University Students
            </motion.div>

            <motion.h1
              variants={fadeInUp}
              className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-foreground text-balance mb-6"
            >
              Your timetable. <br />
              <span className="text-primary">Shared effortlessly.</span>
            </motion.h1>

            <motion.p
              variants={fadeInUp}
              className="text-base sm:text-lg text-muted-foreground text-balance max-w-xl mb-8 leading-relaxed"
            >
              Create your university timetable, detect class conflicts in real-time, and share it with friends instantly via QR or links. Discover, save, and import schedules with ease.
            </motion.p>

            <motion.div
              variants={fadeInUp}
              className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto"
            >
              <Link href="/register" className="w-full sm:w-auto">
                <Button size="lg" className="w-full gap-2 text-sm shadow-md">
                  Create Your Timetable <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
              <Link href="/explore" className="w-full sm:w-auto">
                <Button size="lg" variant="outline" className="w-full text-sm">
                  Explore Timetables
                </Button>
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Timetable Preview Section */}
      <section className="py-8 bg-muted/30 border-y border-border/40">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="relative rounded-xl border border-border bg-card shadow-2xl overflow-hidden"
          >
            {/* Header bar of preview */}
            <div className="flex items-center justify-between px-4 py-3 bg-muted border-b border-border">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-destructive/60" />
                <span className="w-3 h-3 rounded-full bg-amber-500/60" />
                <span className="w-3 h-3 rounded-full bg-emerald-500/60" />
              </div>
              <span className="text-xs font-semibold text-muted-foreground">My Timetable — Semester 1</span>
              <div className="w-12" />
            </div>

            {/* Interactive Grid Mockup */}
            <div className="p-4 overflow-x-auto">
              <div className="min-w-[800px] grid grid-cols-6 gap-2">
                {/* Time Column Header */}
                <div className="text-[10px] font-semibold text-muted-foreground/80 uppercase pb-2">Time</div>
                <div className="text-[10px] font-semibold text-muted-foreground uppercase pb-2">Monday</div>
                <div className="text-[10px] font-semibold text-muted-foreground uppercase pb-2">Tuesday</div>
                <div className="text-[10px] font-semibold text-muted-foreground uppercase pb-2">Wednesday</div>
                <div className="text-[10px] font-semibold text-muted-foreground uppercase pb-2">Thursday</div>
                <div className="text-[10px] font-semibold text-muted-foreground uppercase pb-2">Friday</div>

                {/* Time Row 9:00 */}
                <div className="text-xs font-medium text-muted-foreground py-2 border-t border-border/50">09:00 AM</div>
                <div className="p-2.5 rounded-lg border border-indigo-500/30 bg-indigo-500/10 text-indigo-600 dark:text-indigo-400">
                  <div className="text-xs font-bold">ICT2109</div>
                  <div className="text-[10px] font-semibold mt-0.5 truncate">Database Systems</div>
                  <div className="text-[9px] mt-1 text-muted-foreground font-medium">Lab 02</div>
                </div>
                <div className="border-t border-border/30" />
                <div className="p-2.5 rounded-lg border border-cyan-500/30 bg-cyan-500/10 text-cyan-600 dark:text-cyan-400">
                  <div className="text-xs font-bold">MAT2012</div>
                  <div className="text-[10px] font-semibold mt-0.5 truncate">Linear Algebra</div>
                  <div className="text-[9px] mt-1 text-muted-foreground font-medium">Hall 04</div>
                </div>
                <div className="border-t border-border/30" />
                <div className="p-2.5 rounded-lg border border-indigo-500/30 bg-indigo-500/10 text-indigo-600 dark:text-indigo-400">
                  <div className="text-xs font-bold">ICT2109</div>
                  <div className="text-[10px] font-semibold mt-0.5 truncate">Database Systems</div>
                  <div className="text-[9px] mt-1 text-muted-foreground font-medium">Lab 02</div>
                </div>

                {/* Time Row 11:00 */}
                <div className="text-xs font-medium text-muted-foreground py-2 border-t border-border/50">11:00 AM</div>
                <div className="border-t border-border/30" />
                <div className="p-2.5 rounded-lg border border-teal-500/30 bg-teal-500/10 text-teal-600 dark:text-teal-400">
                  <div className="text-xs font-bold">ICT2110</div>
                  <div className="text-[10px] font-semibold mt-0.5 truncate">Web Development</div>
                  <div className="text-[9px] mt-1 text-muted-foreground font-medium">Room 204</div>
                </div>
                <div className="border-t border-border/30" />
                <div className="p-2.5 rounded-lg border border-teal-500/30 bg-teal-500/10 text-teal-600 dark:text-teal-400">
                  <div className="text-xs font-bold">ICT2110</div>
                  <div className="text-[10px] font-semibold mt-0.5 truncate">Web Development</div>
                  <div className="text-[9px] mt-1 text-muted-foreground font-medium">Room 204</div>
                </div>
                <div className="p-2.5 rounded-lg border border-amber-500/30 bg-amber-500/10 text-amber-600 dark:text-amber-400">
                  <div className="text-xs font-bold">GEN2010</div>
                  <div className="text-[10px] font-semibold mt-0.5 truncate">Communication Skills</div>
                  <div className="text-[9px] mt-1 text-muted-foreground font-medium">Room 102</div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Problem & Motivation */}
      <section className="py-20 lg:py-28 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div>
            <h2 className="text-3xl font-bold tracking-tight text-foreground mb-4">
              Why Managing Schedules is Hard
            </h2>
            <p className="text-muted-foreground mb-6 leading-relaxed">
              Every semester, students struggle with messy PDF timetables, mismatched group assignments, overlapping classes, and constantly asking friends, <span className="italic">"Are you free during this period?"</span>
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Timetable Sharing eliminates the friction. Plan your schedule, identify scheduling conflicts immediately, and send your link or QR code to your friends or study groups instantly.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="p-5 rounded-lg border border-border/50 bg-card">
              <h4 className="font-semibold mb-1 text-sm">Class Overlaps</h4>
              <p className="text-xs text-muted-foreground">Automatic checks notify you if you double-book a slot.</p>
            </div>
            <div className="p-5 rounded-lg border border-border/50 bg-card">
              <h4 className="font-semibold mb-1 text-sm">Messy Sharing</h4>
              <p className="text-xs text-muted-foreground">Share an interactive web view, not a blurry screenshot.</p>
            </div>
            <div className="p-5 rounded-lg border border-border/50 bg-card">
              <h4 className="font-semibold mb-1 text-sm">Import Schedules</h4>
              <p className="text-xs text-muted-foreground">Copy shared timetables or merge non-conflicting lectures.</p>
            </div>
            <div className="p-5 rounded-lg border border-border/50 bg-card">
              <h4 className="font-semibold mb-1 text-sm">Privacy Options</h4>
              <p className="text-xs text-muted-foreground">Keep schedules private or make them searchable to university batches.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Feature Grid */}
      <section id="features" className="py-20 bg-muted/20 border-y border-border/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl font-bold tracking-tight text-foreground mb-4">
              Everything You Need in One Place
            </h2>
            <p className="text-sm text-muted-foreground">
              Built with professional SaaS standards to make timetable management fluid and accessible.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Feature 1 */}
            <div className="flex flex-col p-6 rounded-xl border border-border bg-card hover:shadow-md transition-shadow">
              <div className="w-10 h-10 rounded-lg bg-primary/10 text-primary flex items-center justify-center mb-4">
                <CalendarDays className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-semibold mb-2">Beautiful Weekly Planner</h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Add, duplicate, and edit schedules on a professional desktop calendar grid, or switch to a optimized mobile view on the go.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="flex flex-col p-6 rounded-xl border border-border bg-card hover:shadow-md transition-shadow">
              <div className="w-10 h-10 rounded-lg bg-primary/10 text-primary flex items-center justify-center mb-4">
                <Share2 className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-semibold mb-2">Instant Sharing</h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Generate secure share links or QR codes. Control whether your schedule is public, visible to batchmates, or completely private.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="flex flex-col p-6 rounded-xl border border-border bg-card hover:shadow-md transition-shadow">
              <div className="w-10 h-10 rounded-lg bg-primary/10 text-primary flex items-center justify-center mb-4">
                <Compass className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-semibold mb-2">Explore & Discover</h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Search public timetables by university, department, semester, or lecturer. Save timetables to your dashboard for reference.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-20 lg:py-28 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl font-bold tracking-tight text-foreground mb-4">
            How It Works
          </h2>
          <p className="text-sm text-muted-foreground">
            Get started in minutes with our streamlined user flow.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 relative">
          <div className="flex flex-col items-center text-center">
            <div className="w-12 h-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold mb-4 shadow-md">
              1
            </div>
            <h3 className="font-semibold mb-2">Create Account</h3>
            <p className="text-xs text-muted-foreground max-w-xs leading-relaxed">
              Register using your email or Google. Add your university details to personalize your explore dashboard.
            </p>
          </div>
          <div className="flex flex-col items-center text-center">
            <div className="w-12 h-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold mb-4 shadow-md">
              2
            </div>
            <h3 className="font-semibold mb-2">Add Your Classes</h3>
            <p className="text-xs text-muted-foreground max-w-xs leading-relaxed">
              Input class codes, locations, times, and colors. Our backend checks for overlaps and alerts you instantly.
            </p>
          </div>
          <div className="flex flex-col items-center text-center">
            <div className="w-12 h-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold mb-4 shadow-md">
              3
            </div>
            <h3 className="font-semibold mb-2">Share & Collaborate</h3>
            <p className="text-xs text-muted-foreground max-w-xs leading-relaxed">
              Send your timetable URL to classmates. Allow them to import your classes directly to resolve group meeting times.
            </p>
          </div>
        </div>
      </section>

      {/* Mobile Experience Section */}
      <section className="py-20 bg-muted/20 border-y border-border/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="order-2 md:order-1 flex justify-center">
              {/* Responsive Mobile Layout Mockup */}
              <div className="w-64 h-[480px] rounded-[32px] border-[6px] border-foreground bg-background shadow-2xl relative overflow-hidden flex flex-col">
                <div className="h-6 w-32 bg-foreground absolute top-0 left-1/2 -translate-x-1/2 rounded-b-xl z-20" />
                <div className="h-10 border-b border-border flex items-center px-4 pt-4 shrink-0">
                  <span className="text-[10px] font-bold">Timetable</span>
                </div>
                <div className="p-3 flex-1 flex flex-col min-h-0 bg-muted/30">
                  <div className="flex gap-1 mb-3 shrink-0">
                    <span className="px-2 py-1 rounded bg-primary text-primary-foreground text-[8px] font-bold">Mon</span>
                    <span className="px-2 py-1 rounded bg-card text-muted-foreground text-[8px] font-medium">Tue</span>
                    <span className="px-2 py-1 rounded bg-card text-muted-foreground text-[8px] font-medium">Wed</span>
                    <span className="px-2 py-1 rounded bg-card text-muted-foreground text-[8px] font-medium">Thu</span>
                    <span className="px-2 py-1 rounded bg-card text-muted-foreground text-[8px] font-medium">Fri</span>
                  </div>
                  <div className="space-y-2 flex-1 overflow-y-auto no-scrollbar pb-4">
                    <div className="p-2 bg-indigo-500/10 border border-indigo-500/30 rounded-lg text-indigo-600 dark:text-indigo-400">
                      <div className="text-[8px] font-bold">09:00 – 10:00</div>
                      <div className="text-[10px] font-bold truncate">Database Systems</div>
                      <div className="text-[8px] text-muted-foreground">Lab 02</div>
                    </div>
                    <div className="p-2 bg-teal-500/10 border border-teal-500/30 rounded-lg text-teal-600 dark:text-teal-400">
                      <div className="text-[8px] font-bold">11:00 – 12:00</div>
                      <div className="text-[10px] font-bold truncate">Web Development</div>
                      <div className="text-[8px] text-muted-foreground">Room 204</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="order-1 md:order-2">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-primary/20 bg-primary/5 text-xs font-semibold text-primary mb-4">
                <Smartphone className="w-3.5 h-3.5" /> Mobile-Optimized View
              </div>
              <h2 className="text-3xl font-bold tracking-tight text-foreground mb-4">
                Check Your Classes On the Go
              </h2>
              <p className="text-muted-foreground mb-6 leading-relaxed">
                No need to pinch-to-zoom a desktop calendar grid. We automatically render your timetable into a day-by-day swipe list, designed specifically for one-handed view between lectures.
              </p>
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-sm text-foreground">
                  <CheckCircle2 className="w-4.5 h-4.5 text-primary shrink-0" /> Day selector buttons
                </div>
                <div className="flex items-center gap-2 text-sm text-foreground">
                  <CheckCircle2 className="w-4.5 h-4.5 text-primary shrink-0" /> Easy touch cards for locations
                </div>
                <div className="flex items-center gap-2 text-sm text-foreground">
                  <CheckCircle2 className="w-4.5 h-4.5 text-primary shrink-0" /> Fast swipe access to upcoming sessions
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section id="benefits" className="py-20 lg:py-28 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl font-bold tracking-tight text-foreground mb-4">
            Designed for Student Life
          </h2>
          <p className="text-sm text-muted-foreground">
            Say goodbye to scheduling headaches.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="p-6 bg-card border border-border/50 rounded-xl">
            <h4 className="font-semibold text-base mb-2">Zero Overlaps</h4>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Plan with peace of mind. Immediate alerts block conflict errors on save.
            </p>
          </div>
          <div className="p-6 bg-card border border-border/50 rounded-xl">
            <h4 className="font-semibold text-base mb-2">Import with 1-Click</h4>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Working on group projects? Copy their lectures or import non-conflicting slots instantly.
            </p>
          </div>
          <div className="p-6 bg-card border border-border/50 rounded-xl">
            <h4 className="font-semibold text-base mb-2">Searchable Batches</h4>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Find standard batch timetables created by department reps. Never search chat threads for PDFs.
            </p>
          </div>
          <div className="p-6 bg-card border border-border/50 rounded-xl">
            <h4 className="font-semibold text-base mb-2">Premium Experience</h4>
            <p className="text-xs text-muted-foreground leading-relaxed">
              No ads, no bloat. Fully responsive desktop layouts, fast server actions, and instant local database queries.
            </p>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 lg:py-28 bg-primary text-primary-foreground text-center relative overflow-hidden">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-4">
            Ready to Organize Your Semester?
          </h2>
          <p className="text-primary-foreground/80 max-w-md mx-auto text-sm sm:text-base mb-8">
            Create your profile, plan your weekly schedule, and share it with friends in seconds.
          </p>
          <Link href="/register">
            <Button size="lg" variant="secondary" className="shadow-lg hover:shadow-xl transition-all">
              Create Your Timetable Now
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-background border-t border-border py-8 shrink-0">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-muted-foreground">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded bg-primary flex items-center justify-center">
              <GraduationCap className="w-3.5 h-3.5 text-primary-foreground" />
            </div>
            <span className="font-semibold text-foreground">Timetable</span>
          </div>
          <p>&copy; {new Date().getFullYear()} Timetable Sharing. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
