// src/features/auth/components/login-form.tsx
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Lock,
  Mail,
  Eye,
  EyeOff,
  ArrowRight,
  Shield,
  TrendingUp,
  Users,
  ChevronDown,
  Sparkles,
  Check,
  AlertCircle,
  Loader2,
} from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { AxeplayLogo } from "@/components/shared/axeplay-logo";
import {
  FEDERATION_TENANTS,
  type FederationTenant,
} from "@/config/federation-tenants.config";
import { useLogin } from "../hooks/use-login";
import { cn } from "@/lib/utils";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export function LoginForm() {
  const navigate = useNavigate();

  // 1. TanStack Query Mutation Hook
  const loginMutation = useLogin();

  const [selectedTenant, setSelectedTenant] = useState<FederationTenant>(
    FEDERATION_TENANTS[0],
  );
  const [email, setEmail] = useState<string>("chief@chessfed.org");
  const [password, setPassword] = useState<string>("FedPass123");
  const [showPassword, setShowPassword] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const [isForgotPassword, setIsForgotPassword] = useState(false);
  const [resetEmail, setResetEmail] = useState("");
  const [isResetSent, setIsResetSent] = useState(false);
  const [isResetLoading, setIsResetLoading] = useState(false);

  const handleSelectTenant = (tenant: FederationTenant) => {
    setSelectedTenant(tenant);
    setErrorMessage(null);
    if (tenant.sport === "chess") {
      setEmail("chief@chessfed.org");
      setPassword("FedPass123");
    } else {
      setEmail(tenant.demoUser.email);
      setPassword(tenant.demoUser.password);
    }
  };

  // 2. Real API Login Handler
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    const trimmedEmail = email.trim();
    if (!trimmedEmail || !password) {
      setErrorMessage("Please enter both email and password.");
      return;
    }

    try {
      const response = await loginMutation.mutateAsync({
        email: trimmedEmail,
        password,
      });

      toast.success(`Welcome back, ${response.user.name || "User"}!`);
      navigate("/dashboard", { replace: true });
    } catch (err: any) {
      const backendMsg =
        err?.response?.data?.error?.message ||
        err?.response?.data?.message ||
        err?.message ||
        "Invalid email or password. Please check your credentials.";

      setErrorMessage(backendMsg);
      toast.error(backendMsg);
    }
  };

  const handleForgotPassword = (e: React.FormEvent) => {
    e.preventDefault();
    if (!resetEmail.trim()) {
      toast.error("Please enter a valid email address.");
      return;
    }

    setIsResetLoading(true);
    setTimeout(() => {
      setIsResetLoading(false);
      setIsResetSent(true);
      toast.success("Password reset instructions sent.");
    }, 600);
  };

  const isSubmitting = loginMutation.isPending;

  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-slate-950 font-sans select-none">
      {/* 1. FULL-WIDTH BACKGROUND GRAPHIC & DUAL-LAYER OVERLAY */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <img
          key={selectedTenant.bannerImage}
          src={selectedTenant.bannerImage}
          alt={selectedTenant.name}
          className="h-full w-full object-cover object-center brightness-95 contrast-110 saturate-110 transition-all duration-700"
        />

        <div className="absolute inset-0 bg-gradient-to-r from-slate-950/65 via-slate-950/15 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_left_center,rgba(163,230,53,0.18),transparent_45%)]" />
      </div>

      {/* 2. TOP-LEFT LOGO */}
      <div className="absolute top-6 left-6 sm:top-8 sm:left-10 z-20">
        <AxeplayLogo
          variant="light"
          size="lg"
          className="scale-100 origin-left"
        />
      </div>

      {/* 3. TOP-RIGHT FEDERATION / ROLE SELECTOR */}
      <div className="absolute top-6 right-6 sm:top-8 sm:right-10 z-20">
        <DropdownMenu>
          <DropdownMenuTrigger>
            <div className="flex items-center gap-2 rounded-full border border-white/25 bg-slate-900/80 backdrop-blur-md px-4 py-2 text-xs font-semibold text-white shadow-xl hover:bg-slate-800 hover:border-emerald-400/50 transition-all cursor-pointer">
              <span className="text-sm">{selectedTenant.badgeEmoji}</span>
              <span className="font-bold text-white">
                {selectedTenant.name}
              </span>
              <ChevronDown className="h-3.5 w-3.5 text-white/70" />
            </div>
          </DropdownMenuTrigger>

          <DropdownMenuContent className="w-68 p-2 border-white/20 bg-slate-900/95 text-white backdrop-blur-2xl shadow-2xl rounded-2xl">
            <div className="px-3 py-1.5 border-b border-white/10 mb-1">
              <p className="text-[11px] font-bold text-emerald-400 uppercase tracking-wider flex items-center gap-1.5">
                <Sparkles className="h-3 w-3" />
                Select Federation / Role
              </p>
            </div>

            {FEDERATION_TENANTS.map((tenant) => {
              const isSelected = tenant.id === selectedTenant.id;
              return (
                <DropdownMenuItem
                  key={tenant.id}
                  onClick={() => handleSelectTenant(tenant)}
                  className={cn(
                    "flex items-center gap-3 rounded-xl px-3 py-2.5 cursor-pointer transition-colors text-white hover:bg-white/10",
                    isSelected &&
                      "bg-emerald-500/20 text-emerald-300 font-bold",
                  )}
                >
                  <span className="text-xl shrink-0">{tenant.badgeEmoji}</span>
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-bold truncate">{tenant.name}</p>
                    <p className="text-[10px] text-white/60 truncate">
                      {tenant.demoUser.name} (
                      {tenant.demoUser.role.replace("_", " ")})
                    </p>
                  </div>
                  {isSelected && (
                    <Check className="h-4 w-4 text-emerald-400 shrink-0" />
                  )}
                </DropdownMenuItem>
              );
            })}
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      {/* 4. LEFT COLUMN: DETAILS & FEATURE CARDS */}
      <div className="absolute bottom-10 left-16 sm:left-20 lg:left-28 z-10 max-w-2xl xl:max-w-3xl hidden md:block">
        <div>
          <h1 className="text-4xl xl:text-5xl font-extrabold leading-tight text-white mb-2">
            {selectedTenant.headlineLine1} <br />
            <span className="text-[#a3e635]">
              {selectedTenant.headlineLine2}
            </span>
          </h1>

          <p className="flex items-center gap-3 text-white/90 text-lg mt-3">
            <span className="w-1 h-5 bg-[#a3e635] inline-block rounded-full" />
            <span>{selectedTenant.subTagline}</span>
          </p>
        </div>

        {/* 3 Inline Features */}
        <div className="flex items-center gap-6 mt-8">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#004b87]/90 text-white shadow-md ring-1 ring-white/20">
              <Shield className="h-5 w-5" />
            </div>
            <div className="text-left">
              <h4 className="text-sm font-bold text-white leading-tight">
                Secure Access
              </h4>
              <p className="text-xs text-white/80 mt-0.5 leading-snug">
                Your data is protected
                <br />
                with top security
              </p>
            </div>
          </div>

          <div className="h-8 w-px bg-white/25 hidden sm:block" />

          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#2e7d32]/90 text-white shadow-md ring-1 ring-white/20">
              <TrendingUp className="h-5 w-5" />
            </div>
            <div className="text-left">
              <h4 className="text-sm font-bold text-white leading-tight">
                Real-time Analytics
              </h4>
              <p className="text-xs text-white/80 mt-0.5 leading-snug">
                Track performance
                <br />
                in real-time
              </p>
            </div>
          </div>

          <div className="h-8 w-px bg-white/25 hidden sm:block" />

          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#00695c]/90 text-white shadow-md ring-1 ring-white/20">
              <Users className="h-5 w-5" />
            </div>
            <div className="text-left">
              <h4 className="text-sm font-bold text-white leading-tight">
                Team Management
              </h4>
              <p className="text-xs text-white/80 mt-0.5 leading-snug">
                Manage players and
                <br />
                teams efficiently
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* 5. RIGHT COLUMN: AUTH CARD */}
      <div className="relative z-10 min-h-screen w-full flex items-center justify-center md:justify-end px-4 sm:px-8 md:pr-32 lg:pr-40">
        <div className="w-full max-w-[400px] rounded-[28px] border border-white/90 bg-white p-8 sm:p-9 shadow-2xl text-slate-900 transition-all duration-300">
          <div className="flex justify-center mb-5">
            <AxeplayLogo variant="auto" size="md" />
          </div>

          {!isForgotPassword ? (
            /* ================= 1. LOGIN FORM MODE ================= */
            <>
              <div className="text-center mb-6">
                <h2 className="text-2xl sm:text-3xl font-extrabold font-heading text-slate-900 tracking-tight">
                  Welcome <span className="text-[#22c55e]">Back!</span>
                </h2>
                <p className="mt-1.5 text-xs sm:text-sm text-slate-500 leading-relaxed">
                  Sign in with your email & password to access your portal...
                </p>
              </div>

              {/* Error Alert Banner */}
              {errorMessage && (
                <div className="mb-4 flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 p-3 text-xs text-red-700">
                  <AlertCircle className="h-4 w-4 shrink-0 text-red-500 mt-0.5" />
                  <span className="leading-snug">{errorMessage}</span>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4">
                {/* Email Address */}
                <div className="space-y-1.5 text-left">
                  <Label
                    htmlFor="email"
                    className="text-xs font-semibold text-slate-800"
                  >
                    Email address <span className="text-red-500">*</span>
                  </Label>
                  <div className="relative">
                    <Mail className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                    <Input
                      id="email"
                      type="email"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (errorMessage) setErrorMessage(null);
                      }}
                      placeholder="you@example.com"
                      required
                      disabled={isSubmitting}
                      className="h-11 rounded-xl border-slate-200 bg-slate-50/50 pl-10 text-sm text-slate-900 placeholder:text-slate-400 focus:bg-white focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20"
                    />
                  </div>
                </div>

                {/* Password */}
                <div className="space-y-1.5 text-left">
                  <Label
                    htmlFor="password"
                    className="text-xs font-semibold text-slate-800"
                  >
                    Password <span className="text-red-500">*</span>
                  </Label>
                  <div className="relative">
                    <Lock className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                    <Input
                      id="password"
                      type={showPassword ? "text" : "password"}
                      value={password}
                      onChange={(e) => {
                        setPassword(e.target.value);
                        if (errorMessage) setErrorMessage(null);
                      }}
                      placeholder="••••••••"
                      required
                      disabled={isSubmitting}
                      className="h-11 rounded-xl border-slate-200 bg-slate-50/50 pl-10 pr-10 text-sm text-slate-900 placeholder:text-slate-400 focus:bg-white focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((prev) => !prev)}
                      tabIndex={-1}
                      className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 cursor-pointer"
                    >
                      {showPassword ? (
                        <EyeOff className="h-4 w-4" />
                      ) : (
                        <Eye className="h-4 w-4" />
                      )}
                    </button>
                  </div>

                  <div className="flex justify-end pt-0.5">
                    <button
                      type="button"
                      onClick={() => {
                        setIsForgotPassword(true);
                        setIsResetSent(false);
                        setResetEmail(email);
                      }}
                      className="text-xs font-semibold text-[#1d63ed] hover:underline cursor-pointer"
                    >
                      Forgot Password?
                    </button>
                  </div>
                </div>

                {/* Sign In Button */}
                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="h-11 w-full gap-2 rounded-xl bg-[#1d63ed] hover:bg-[#1553c7] text-white font-bold text-sm shadow-md shadow-blue-600/25 transition-all cursor-pointer"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      <span>Signing in...</span>
                    </>
                  ) : (
                    <>
                      <span>Sign In</span>
                      <ArrowRight className="h-4 w-4" />
                    </>
                  )}
                </Button>

                {/* Bottom Security Note */}
                <div className="pt-1 flex items-center justify-center gap-1.5 text-[11px] text-slate-500 font-medium">
                  <Shield className="h-3.5 w-3.5 text-[#1d63ed]" />
                  <span>Secure JWT Authentication</span>
                </div>
              </form>
            </>
          ) : (
            /* ================= 2. FORGOT PASSWORD MODE ================= */
            <>
              <div className="text-center mb-6">
                <h2 className="text-2xl font-extrabold font-heading text-slate-900 tracking-tight">
                  Reset <span className="text-[#1d63ed]">Password</span>
                </h2>
                <p className="mt-1.5 text-xs text-slate-500 leading-relaxed">
                  Enter your registered email address and we'll send you a link
                  to reset your password.
                </p>
              </div>

              {isResetSent ? (
                <div className="space-y-4 text-center py-2">
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
                    <Check className="h-6 w-6" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-slate-900">
                      Check Your Email
                    </h4>
                    <p className="text-xs text-slate-500 mt-1">
                      Password reset link has been sent to{" "}
                      <strong className="text-slate-800">{resetEmail}</strong>
                    </p>
                  </div>
                  <Button
                    type="button"
                    onClick={() => {
                      setIsForgotPassword(false);
                      setIsResetSent(false);
                    }}
                    className="w-full rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold h-10 mt-2"
                  >
                    Back to Sign In
                  </Button>
                </div>
              ) : (
                <form onSubmit={handleForgotPassword} className="space-y-4">
                  <div className="space-y-1.5 text-left">
                    <Label
                      htmlFor="reset-email"
                      className="text-xs font-semibold text-slate-800"
                    >
                      Registered Email <span className="text-red-500">*</span>
                    </Label>
                    <div className="relative">
                      <Mail className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                      <Input
                        id="reset-email"
                        type="email"
                        value={resetEmail}
                        onChange={(e) => setResetEmail(e.target.value)}
                        placeholder="you@example.com"
                        required
                        disabled={isResetLoading}
                        className="h-11 rounded-xl border-slate-200 bg-slate-50/50 pl-10 text-sm text-slate-900 placeholder:text-slate-400 focus:bg-white focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20"
                      />
                    </div>
                  </div>

                  <Button
                    type="submit"
                    disabled={isResetLoading}
                    className="h-11 w-full gap-2 rounded-xl bg-[#1d63ed] hover:bg-[#1553c7] text-white font-bold text-sm shadow-md shadow-blue-600/25 transition-all cursor-pointer"
                  >
                    {isResetLoading ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        <span>Sending Link...</span>
                      </>
                    ) : (
                      <>
                        <span>Send Reset Link</span>
                        <ArrowRight className="h-4 w-4" />
                      </>
                    )}
                  </Button>

                  <div className="text-center pt-2">
                    <button
                      type="button"
                      onClick={() => setIsForgotPassword(false)}
                      className="text-xs font-semibold text-slate-600 hover:text-slate-900 cursor-pointer"
                    >
                      ← Back to Sign In
                    </button>
                  </div>
                </form>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
