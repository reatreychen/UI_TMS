"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

import { useAppDispatch, useAppSelector } from "@/src/store/hooks";
import { demoLoginThunk, loginThunk, logout, resolveUserRole, selectIsAuthenticated, selectUser } from "@/src/store/slices/authSlice";
import { DemoRole } from "@/src/services/authService";
import { API_URL } from "@/src/lib/api";

const DEMO_ACCOUNTS: { role: DemoRole; label: string; hint: string; icon: string }[] = [
  { role: "customer", label: "Customer", hint: "Help Center", icon: "person" },
  { role: "agent", label: "Agent", hint: "Kanban Queue", icon: "support_agent" },
  { role: "admin", label: "Admin", hint: "Full Suite", icon: "admin_panel_settings" },
];

export default function LoginPage() {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const isAuthenticated = useAppSelector(selectIsAuthenticated);
  const currentUser = useAppSelector(selectUser);

  const handleNavLogout = () => {
    dispatch(logout());
  };
  
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const [demoLoadingRole, setDemoLoadingRole] = useState<DemoRole | null>(null);
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState("");
  const [toastType, setToastType] = useState<"success" | "error">("success");

  const triggerToast = (msg: string, type: "success" | "error" = "success") => {
    setToastMessage(msg);
    setToastType(type);
    setShowToast(true);
    setTimeout(() => setShowToast(false), 3500);
  };

  const redirectAfterAuth = (user: any) => {
    const resolvedRole = resolveUserRole(user);

    setTimeout(() => {
      if (resolvedRole === "admin") {
        router.push("/admin/dashboard");
      } else if (resolvedRole === "agent") {
        router.push("/agent/dashboard");
      } else {
        router.push("/customer/knowledge-base");
      }
    }, 500);
  };

  const handleSignInSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const user = await dispatch(loginThunk({ email, password })).unwrap();
      triggerToast("Authentication successful. Redirecting to workspace...", "success");
      redirectAfterAuth(user);
    } catch (err: any) {
      triggerToast(typeof err === "string" ? err : err?.message || "Failed to sign in. Please check your credentials.", "error");
    } finally {
      setIsLoading(false);
    }
  };

  const handleDemoSignIn = async (role: DemoRole) => {
    setDemoLoadingRole(role);
    try {
      const user = await dispatch(demoLoginThunk(role)).unwrap();
      triggerToast(`Signed in as Demo ${role.charAt(0).toUpperCase() + role.slice(1)}. Redirecting...`, "success");
      redirectAfterAuth(user);
    } catch (err: any) {
      triggerToast(typeof err === "string" ? err : err?.message || "Demo sign-in failed. Please try again.", "error");
    } finally {
      setDemoLoadingRole(null);
    }
  };

  const handleGoogleSignIn = () => {
    window.location.href = `${API_URL}/auth/google`;
  };

  return (
    <div className="flex flex-col min-h-screen bg-surface-dim font-body-md text-on-background">

      {/* TMS Pro Customer Portal NavBar */}
      <header className="bg-white/95 backdrop-blur-md sticky top-0 z-50 w-full border-b border-outline-variant shadow-xs">
        <div className="mx-auto flex w-full max-w-[1440px] items-center justify-between px-container-margin py-2.5">
          <div className="flex items-center gap-8">
            <Link href="/customer/knowledge-base" className="group flex items-center gap-2.5 transition-transform hover:scale-[1.02] active:scale-95">
              <div className="relative w-9 h-9 rounded-xl overflow-hidden shadow-xs border border-primary/20 bg-primary/10 flex items-center justify-center group-hover:shadow-md transition-all">
                <img
                  src="/images/tms_pro_logo.jpg"
                  alt="TMS Pro Logo"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex flex-col">
                <span className="text-lg font-extrabold tracking-tight text-primary leading-tight">
                  TMS <span className="text-secondary font-bold">Pro</span>
                </span>
                <span className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant/70 leading-none">
                  Enterprise
                </span>
              </div>
            </Link>
          </div>
        </div>
      </header>


      <main className="flex-grow flex items-center justify-center px-container-margin py-12">
        <div className="w-full max-w-[440px] animate-in fade-in slide-in-from-bottom-4 duration-500">

          {/* Login Card */}
          <div className="bg-surface-container-lowest rounded-xl border border-outline-variant p-stack-lg shadow-xl">
            <div className="mb-stack-lg text-center">
              <h2 className="font-display text-headline-lg text-on-surface font-bold">
                Welcome back
              </h2>
              <p className="font-body-md text-body-md text-secondary mt-1">
                Please enter your details to sign in
              </p>
            </div>

            {/* Prominent Warning */}
            {toastMessage && toastType === "error" && (
              <div className="mb-5 p-3.5 rounded-xl border border-red-200 bg-red-50 text-red-700 text-sm font-semibold flex items-start gap-2.5 animate-in fade-in slide-in-from-top-2 duration-200">
                <span className="material-symbols-outlined text-[20px] text-red-600 shrink-0 mt-0.5">
                  warning
                </span>
                <p className="leading-snug">{toastMessage}</p>
              </div>
            )}

            {/* Form */}
            <form onSubmit={handleSignInSubmit} className="space-y-stack-md">
              <div className="space-y-1">
                <label className="font-label-md text-label-md text-on-surface-variant block font-semibold" htmlFor="email">
                  Email Address
                </label>
                <input
                  id="email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@company.com"
                  className="w-full px-4 py-3 rounded-lg border border-outline-variant bg-surface font-body-md text-body-md text-on-surface focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                />
              </div>

              <div className="space-y-1">
                <div className="flex justify-between items-center">
                  <label className="font-label-md text-label-md text-on-surface-variant font-semibold" htmlFor="password">
                    Password
                  </label>
                  <Link
                    href="/forgot-password"
                    className="font-label-md text-label-md text-primary hover:underline font-semibold"
                  >
                    Forgot password?
                  </Link>
                </div>
                <div className="relative">
                  <input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full px-4 py-3 rounded-lg border border-outline-variant bg-surface font-body-md text-body-md text-on-surface focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all pr-10"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-secondary hover:text-primary transition-colors cursor-pointer"
                    title={showPassword ? "Hide password" : "Show password"}
                  >
                    <span className="material-symbols-outlined text-xl">
                      {showPassword ? "visibility_off" : "visibility"}
                    </span>
                  </button>
                </div>
              </div>

              <div className="flex items-center gap-2 py-1">
                <input
                  id="remember"
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="w-4 h-4 rounded border-outline-variant text-primary focus:ring-primary-container cursor-pointer"
                />
                <label htmlFor="remember" className="font-body-md text-body-md text-secondary cursor-pointer select-none">
                  Keep me signed in for 30 days
                </label>
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full bg-primary-container hover:bg-primary text-on-primary font-display font-bold py-3 rounded-lg transition-all duration-200 active:scale-[0.98] shadow-sm cursor-pointer flex items-center justify-center gap-2 disabled:opacity-50"
              >
                {isLoading && <span className="material-symbols-outlined text-sm animate-spin">sync</span>}
                <span>{isLoading ? "Signing in..." : "Sign In"}</span>
              </button>
            </form>

            {/* Divider */}
            <div className="relative my-stack-lg">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-outline-variant" />
              </div>
              <div className="relative flex justify-center text-label-md uppercase">
                <span className="bg-surface-container-lowest px-3 text-secondary font-semibold text-xs">
                  Or continue with
                </span>
              </div>
            </div>

            {/* SSO / Social */}
            <div className="grid grid-cols-1 gap-3">
              <button
                type="button"
                onClick={handleGoogleSignIn}
                className="flex items-center justify-center gap-3 w-full bg-white border border-outline-variant hover:bg-surface-container-low py-2.5 rounded-lg transition-colors font-body-md text-body-md text-on-surface font-semibold cursor-pointer shadow-xs"
              >
                <svg className="w-5 h-5" viewBox="0 0 24 24">
                  <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
                  <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
                  <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05" />
                  <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
                </svg>
                <span>Sign in with Google</span>
              </button> 
            </div>

            {/* Quick 1-Click Demo Access */}
            <div className="mt-5 pt-4 border-t border-outline-variant">
              <p className="text-center text-xs font-semibold uppercase tracking-wider text-secondary mb-2.5">
                Quick Demo Access
              </p>
              <div className="grid grid-cols-3 gap-2">
                {DEMO_ACCOUNTS.map((account) => {
                  const isDemoLoading = demoLoadingRole === account.role;
                  return (
                    <button
                      key={account.role}
                      type="button"
                      disabled={isLoading || demoLoadingRole !== null}
                      onClick={() => handleDemoSignIn(account.role)}
                      className="flex flex-col items-center justify-center gap-0.5 rounded-lg border border-outline-variant bg-surface-container-low/60 hover:bg-primary/5 hover:border-primary/40 py-2 px-2 transition-all cursor-pointer disabled:opacity-50"
                    >
                      <span className={`material-symbols-outlined text-[18px] text-primary ${isDemoLoading ? "animate-spin" : ""}`}>
                        {isDemoLoading ? "sync" : account.icon}
                      </span>
                      <span className="text-xs font-bold text-on-surface">{account.label}</span>
                      <span className="text-[10px] text-secondary leading-tight">{account.hint}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-stack-lg text-center">
              <p className="font-body-md text-body-md text-secondary">
                Don't have an account?{" "}
                <Link href="/register" className="text-primary font-bold hover:underline">
                  Register Account
                </Link>
              </p>
            </div>
          </div>

          {/* Security Trust Badges */}
          <div className="mt-stack-md flex justify-center gap-stack-md opacity-70">
            <div className="flex items-center gap-1 text-secondary">
              <span className="material-symbols-outlined text-sm">lock</span>
              <span className="text-[10px] font-bold uppercase tracking-wider">AES-256 Encrypted</span>
            </div>
            <div className="flex items-center gap-1 text-secondary">
              <span className="material-symbols-outlined text-sm">verified_user</span>
              <span className="text-[10px] font-bold uppercase tracking-wider">SOC2 Compliant</span>
            </div>
          </div>
        </div>
      </main>

      {/* Atmosphere Background Glow Decoration */}
      <div className="fixed top-0 right-0 -z-10 w-1/3 h-1/2 opacity-20 pointer-events-none">
        <div className="w-full h-full blur-[120px] bg-primary rounded-full translate-x-1/2 -translate-y-1/2" />
      </div>
      <div className="fixed bottom-0 left-0 -z-10 w-1/4 h-1/3 opacity-10 pointer-events-none">
        <div className="w-full h-full blur-[100px] bg-secondary rounded-full -translate-x-1/2 translate-y-1/2" />
      </div>

      {/* Floating Toast Notification */}
      {showToast && (
        <div className={`fixed bottom-6 right-6 z-50 ${toastType === 'error' ? 'bg-error-container text-on-error-container border border-error/30' : 'bg-inverse-surface text-inverse-on-surface'} px-4 py-3 rounded-xl shadow-2xl flex items-center gap-3 animate-in slide-in-from-bottom duration-200`}>
          <span className={`material-symbols-outlined ${toastType === 'error' ? 'text-error' : 'text-green-400'}`}>
            {toastType === 'error' ? 'error' : 'check_circle'}
          </span>
          <p className="text-body-md font-medium">{toastMessage}</p>
        </div>
      )}
    </div>
  );
}
