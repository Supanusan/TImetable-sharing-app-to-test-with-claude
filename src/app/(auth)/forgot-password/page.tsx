"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2, ArrowLeft, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { forgotPasswordSchema, type ForgotPasswordInput } from "@/schemas/auth.schema";
import { authClient } from "@/lib/auth-client";

export default function ForgotPasswordPage() {
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(false);
  const [isSent, setIsSent] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ForgotPasswordInput>({
    resolver: zodResolver(forgotPasswordSchema),
    defaultValues: {
      email: "",
    },
  });

  const onSubmit = async (data: ForgotPasswordInput) => {
    setIsLoading(true);
    try {
      await authClient.requestPasswordReset({
        email: data.email,
        redirectTo: `${window.location.origin}/reset-password`,
        fetchOptions: {
          onSuccess: () => {
            setIsSent(true);
            toast({
              title: "Email sent!",
              description: "A password reset link has been sent to your email address.",
            });
          },
          onError: (ctx) => {
            toast({
              variant: "destructive",
              title: "Failed to send email",
              description: ctx.error.message || "Something went wrong. Please check the email address.",
            });
            setIsLoading(false);
          },
        },
      });
    } catch (err) {
      toast({
        variant: "destructive",
        title: "Request failed",
        description: "An unexpected error occurred. Please try again.",
      });
      setIsLoading(false);
    }
  };

  if (isSent) {
    return (
      <div className="space-y-6 text-center">
        <div className="flex justify-center">
          <div className="w-12 h-12 rounded-full bg-primary/10 text-primary flex items-center justify-center">
            <Mail className="w-6 h-6" />
          </div>
        </div>
        <div className="space-y-2">
          <h1 className="text-2xl font-bold tracking-tight">Check Your Email</h1>
          <p className="text-sm text-muted-foreground leading-relaxed">
            We sent a password reset link to your email address. Follow the instructions to reset your password.
          </p>
        </div>
        <Link href="/login" className="inline-flex items-center text-sm font-semibold text-primary hover:underline gap-1.5 justify-center">
          <ArrowLeft className="w-4 h-4" /> Back to Sign In
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <Link href="/login" className="inline-flex items-center text-xs font-semibold text-muted-foreground hover:text-foreground gap-1 mb-2">
          <ArrowLeft className="w-3.5 h-3.5" /> Back to Sign In
        </Link>
        <h1 className="text-2xl font-bold tracking-tight text-foreground">Forgot Password</h1>
        <p className="text-sm text-muted-foreground leading-relaxed">
          Enter your email address and we will send you a link to reset your password.
        </p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div className="space-y-1.5">
          <Label htmlFor="email">Email Address</Label>
          <Input
            id="email"
            type="email"
            placeholder="name@university.edu"
            disabled={isLoading}
            {...register("email")}
            className={errors.email ? "border-destructive focus-visible:ring-destructive" : ""}
          />
          {errors.email && (
            <p className="text-xs text-destructive mt-0.5">{errors.email.message}</p>
          )}
        </div>

        <Button type="submit" className="w-full font-medium" disabled={isLoading}>
          {isLoading && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
          Send Reset Link
        </Button>
      </form>
    </div>
  );
}
