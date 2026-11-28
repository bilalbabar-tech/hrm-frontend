import { useEffect, useRef, useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { useDispatch } from "react-redux";
import { gsap } from "gsap";
import apis from "../apis";
import { login } from "../redux/slices/authSlice";
import { toast } from "react-toastify";
import {
  Check,
  ExternalLink,
  Eye,
  EyeOff,
  LockKeyhole,
  Mail,
  ShieldCheck,
} from "lucide-react";
import pasl from "../assets/pasl-logo.png";
import bns from "../assets/bns-logo.png";

const roles = {
  employee: {
    title: "Employee Login",
    subtitle: "Access your dashboard",
    button: "Sign In Securely",
    toast: "Welcome back, Employee",
  },
  hr: {
    title: "HR Portal Login",
    subtitle: "Manage people, recruitment & performance",
    button: "Access HR Portal",
    toast: "Welcome to HR Portal",
  },
  admin: {
    title: "Admin Console",
    subtitle: "System configuration & full control",
    button: "Enter Admin Console",
    toast: "Admin access granted",
  },
};

const particles = Array.from({ length: 28 }, (_, index) => ({
  id: index,
  left: `${(index * 37 + 11) % 100}%`,
  top: `${(index * 61 + 7) % 100}%`,
  delay: `${(index % 7) * 0.35}s`,
  duration: `${4 + (index % 6)}s`,
}));

function BrandLogo({ src, alt, className = "" }) {
  return (
    <img
      src={src}
      alt={alt}
      className={`object-contain drop-shadow-[0_8px_28px_rgba(0,0,0,0.55)] transition duration-300 hover:-translate-y-1 hover:scale-105 ${className}`}
    />
  );
}

export default function Auth() {
  const [role, setRole] = useState("employee");
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(false);
  const dispatch = useDispatch();
  const [email, setEmail] = useState("viviana.peter@praetorian-pk.com");
  const [password, setPassword] = useState("420000000000");
  const [splashVisible, setSplashVisible] = useState(true);

  const splashRef = useRef(null);
  const wrapperRef = useRef(null);
  const cardRef = useRef(null);
  const tiltWrapRef = useRef(null);
  const { mutate: mutateLogin, isPending: loading } = useMutation({
    mutationFn: (body) => apis.loginUser(body),
    onError: (error) => {
      console.error("this is response", error)
      toast.error(error?.response?.data?.message || error || "Login failed");
    },
    onSuccess: ({ data }) => {
      const token = data?.data?.token;
      if (token) localStorage.setItem("token", token);
      dispatch(login(data));
      toast.success(data?.message || "Logged in successfully");
    },
  });

  useEffect(() => {
    const ctx = gsap.context(() => {
      const splashTimeline = gsap.timeline({
        onComplete: () => setSplashVisible(false),
      });

      splashTimeline
        .fromTo(
          ".splash-logos",
          { opacity: 0, scale: 0.88 },
          { opacity: 1, scale: 1, duration: 0.5, ease: "power2.out" },
        )
        .fromTo(
          ".splash-item-left",
          { x: -24, opacity: 0 },
          { x: 0, opacity: 1, duration: 0.7, ease: "power3.out" },
          "-=0.35",
        )
        .fromTo(
          ".splash-item-right",
          { x: 24, opacity: 0 },
          { x: 0, opacity: 1, duration: 0.7, ease: "power3.out" },
          "-=0.65",
        )
        .fromTo(
          ".splash-divider",
          { scaleY: 0, opacity: 0 },
          { scaleY: 1, opacity: 1, duration: 0.55, ease: "power2.out" },
          "-=0.45",
        )
        .fromTo(
          ".splash-copy",
          { y: 14, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.45, stagger: 0.08, ease: "power2.out" },
          "-=0.2",
        )
        .fromTo(
          ".splash-progress",
          { y: 10, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.4, ease: "power2.out" },
          "-=0.1",
        )
        .to(".splash-progress-bar", {
          width: "100%",
          duration: 1.8,
          ease: "power1.inOut",
        })
        .to(
          ".splash-content",
          { opacity: 0, y: -12, duration: 0.4, stagger: 0.04, ease: "power2.in" },
          "+=0.1",
        )
        .to(splashRef.current, {
          opacity: 0,
          duration: 0.6,
          ease: "power2.inOut",
        });

      gsap.fromTo(
        wrapperRef.current,
        { opacity: 0, y: 24 },
        { opacity: 1, y: 0, duration: 0.85, delay: 2.5, ease: "power3.out" },
      );

      gsap.to(".geo-shape-one", {
        x: 8, y: 12, duration: 7, repeat: -1, yoyo: true, ease: "sine.inOut",
      });
      gsap.to(".geo-shape-two", {
        x: -6, y: -10, duration: 6, delay: 1, repeat: -1, yoyo: true, ease: "sine.inOut",
      });
      gsap.to(".geo-shape-three", {
        x: 5, y: 8, duration: 5.5, delay: 0.5, repeat: -1, yoyo: true, ease: "sine.inOut",
      });
      gsap.to(".floating-particle", {
        opacity: "random(0.15, 0.65)",
        y: "random(-45, 45)",
        x: "random(-20, 20)",
        duration: "random(4, 10)",
        delay: "random(0, 2.5)",
        repeat: -1,
        yoyo: true,
        stagger: { each: 0.08, from: "random" },
        ease: "sine.inOut",
      });
    });

    return () => {
      ctx.revert();
    };
  }, []);

  const handleRoleChange = (nextRole) => {
    if (nextRole === role) return;
    setRole(nextRole);
    if (cardRef.current) {
      gsap.fromTo(
        cardRef.current,
        { scale: 1 },
        { scale: 1.012, duration: 0.2, yoyo: true, repeat: 1, ease: "power2.inOut" },
      );
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!email.trim() || !password) {
      toast.error("Please fill in all fields");
      if (cardRef.current) {
        gsap.fromTo(
          cardRef.current,
          { x: 0 },
          {
            x: 8, duration: 0.06, repeat: 5, yoyo: true, ease: "power1.inOut",
            onComplete: () => gsap.set(cardRef.current, { x: 0 })
          },
        );
      }
      return;
    }

    mutateLogin({ email: email.trim(), password, role });
  };

  const handleTiltMove = (event) => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const rect = tiltWrapRef.current?.getBoundingClientRect();
    if (!rect || !cardRef.current) return;
    const x = (event.clientX - rect.left) / rect.width;
    const y = (event.clientY - rect.top) / rect.height;

    gsap.to(cardRef.current, {
      rotateY: (x - 0.5) * 8,
      rotateX: (0.5 - y) * 7,
      duration: 0.35,
      ease: "power2.out",
      transformPerspective: 1100,
      overwrite: "auto",
    });
  };

  const resetTilt = () => {
    if (!cardRef.current) return;
    gsap.to(cardRef.current, {
      rotateX: 0,
      rotateY: 0,
      duration: 0.5,
      ease: "power3.out",
      overwrite: "auto",
    });
  };

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#020a14] px-3 py-8 font-['Inter',system-ui,sans-serif] text-[#f0f7ff]">
      {/* Background */}
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_-10%,rgba(26,111,196,0.28),transparent_55%),radial-gradient(ellipse_55%_45%_at_90%_80%,rgba(15,76,138,0.22),transparent_50%),radial-gradient(ellipse_45%_40%_at_5%_70%,rgba(34,139,230,0.12),transparent_50%),linear-gradient(165deg,#020a14_0%,#041222_40%,#03182e_100%)]" />
        <div className="absolute inset-0 -skew-x-8 scale-[1.15] opacity-[0.07] [mask-image:radial-gradient(ellipse_70%_65%_at_50%_40%,black_10%,transparent_70%)] [background:repeating-linear-gradient(0deg,transparent,transparent_11px,rgba(59,158,255,0.6)_11px,rgba(59,158,255,0.6)_12px)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_75%_75%_at_50%_50%,transparent_35%,rgba(0,0,0,0.65)_100%)]" />
        <div className="geo-shape-one absolute left-[6%] top-[12%] h-[120px] w-[180px] -skew-x-12 rounded-md border border-blue-400/20 bg-gradient-to-br from-blue-400/[0.08] to-blue-900/[0.03] shadow-[0_8px_32px_rgba(0,30,80,0.25)] backdrop-blur-md max-sm:hidden" />
        <div className="geo-shape-two absolute bottom-[18%] right-[8%] h-[80px] w-[110px] -skew-x-12 rounded-md border border-blue-400/20 bg-gradient-to-br from-blue-400/[0.08] to-blue-900/[0.03] shadow-[0_8px_32px_rgba(0,30,80,0.25)] backdrop-blur-md max-sm:hidden" />
        <div className="geo-shape-three absolute left-[12%] top-[55%] h-[50px] w-[70px] -skew-x-12 rounded-md border border-blue-400/20 bg-gradient-to-br from-blue-400/[0.08] to-blue-900/[0.03] opacity-70 backdrop-blur-md max-sm:hidden" />
        {particles.map((particle) => (
          <span
            key={particle.id}
            className="floating-particle absolute h-[2px] w-[2px] rounded-full bg-[#4dabf7] opacity-0 shadow-[0_0_8px_rgba(59,158,255,0.4)]"
            style={{
              left: particle.left,
              top: particle.top,
              animationDelay: particle.delay,
              animationDuration: particle.duration,
            }}
          />
        ))}
      </div>

      {/* Intro splash */}
      {splashVisible && (
        <section
          ref={splashRef}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden bg-[#020a14]"
          aria-label="Loading HRM Portal"
        >
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_55%_at_50%_40%,rgba(26,111,196,0.22),transparent_58%),radial-gradient(ellipse_45%_35%_at_50%_70%,rgba(15,76,138,0.12),transparent_50%),linear-gradient(180deg,#020a14_0%,#041222_50%,#020a14_100%)]" />
          <div className="pointer-events-none absolute inset-0 opacity-[0.05] [mask-image:radial-gradient(ellipse_60%_55%_at_50%_45%,black_15%,transparent_70%)] [background-image:linear-gradient(rgba(59,158,255,0.7)_1px,transparent_1px),linear-gradient(90deg,rgba(59,158,255,0.7)_1px,transparent_1px)] [background-size:48px_48px]" />
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_70%_at_50%_50%,transparent_30%,rgba(0,0,0,0.55)_100%)]" />

          <div className="splash-content splash-logos relative z-10 flex items-center justify-center gap-7 max-sm:gap-4">
            <div className="splash-item-left flex flex-col items-center gap-2.5">
              <div className="relative flex h-[110px] w-[110px] items-center justify-center rounded-full border border-blue-400/30 bg-blue-400/[0.06] shadow-[0_0_0_6px_rgba(59,158,255,0.06),0_12px_36px_rgba(0,20,50,0.5)] max-sm:h-[88px] max-sm:w-[88px]">
                <BrandLogo
                  src={pasl}
                  alt="Praetorian"
                  className="relative z-10 w-[72px] max-sm:w-[56px]"
                />
              </div>
              <span className="text-[10px] uppercase tracking-[0.18em] text-[#7a9bb8]">Praetorian</span>
            </div>
            <div className="splash-divider h-[72px] w-px shrink-0 bg-gradient-to-b from-transparent via-blue-400/50 to-transparent max-sm:h-14" />
            <div className="splash-item-right flex flex-col items-center gap-2.5">
              <div className="relative flex h-[110px] w-[110px] items-center justify-center rounded-full border border-blue-400/30 bg-blue-400/[0.06] shadow-[0_0_0_6px_rgba(59,158,255,0.06),0_12px_36px_rgba(0,20,50,0.5)] max-sm:h-[88px] max-sm:w-[88px]">
                <BrandLogo
                  src={bns}
                  alt="BNS Logistics"
                  className="relative z-10 w-[82px] rounded-sm max-sm:w-[66px]"
                />
              </div>
              <span className="text-[10px] uppercase tracking-[0.18em] text-[#7a9bb8]">BNS Logistics</span>
            </div>
          </div>
          <h1 className="splash-content splash-copy relative z-10 mt-8 text-center font-['Space_Grotesk',sans-serif] text-xl font-semibold tracking-[0.16em] text-[#f0f7ff] sm:text-2xl">
            HRM Portal
          </h1>
          <p className="splash-content splash-copy relative z-10 mt-2 text-center text-[10px] uppercase tracking-[0.22em] text-[#7a9bb8]">
            Human Resource Management System
          </p>
          <div className="splash-content splash-progress relative z-10 mt-9 flex flex-col items-center gap-2.5">
            <div className="h-[3px] w-[140px] overflow-hidden rounded-full bg-blue-400/10">
              <div className="splash-progress-bar h-full w-0 rounded-full bg-gradient-to-r from-[#0f4c8a] via-[#3b9eff] to-[#8ecbff] shadow-[0_0_14px_rgba(59,158,255,0.5)]" />
            </div>
            <span className="text-xs tabular-nums tracking-widest text-[#8ecbff]">Loading securely</span>
          </div>
        </section>
      )}

      {/* Login form */}
      <section ref={wrapperRef} className="relative z-10 w-full max-w-[440px] opacity-0">
        {/* <div className="mb-6 text-center">
          <BrandLogo
            src={bns}
            alt="BNS Logistics"
            className="mx-auto mb-3 h-20 w-[92px] cursor-pointer"
          />
          <h1 className="font-['Space_Grotesk',sans-serif] text-2xl font-bold tracking-[0.12em] text-[#f0f7ff]">
            BNS HRM
          </h1>
          <p className="mt-1 text-[10px] uppercase tracking-[0.22em] text-[#7a9bb8]">
            Human Resource Management
          </p>
        </div> */}

        {/* <div className="relative mb-5 flex overflow-hidden rounded-[14px] border border-blue-400/20 bg-[#081c34]/50 p-1.5 shadow-[0_8px_24px_rgba(0,20,50,0.3)] backdrop-blur-xl">
          {Object.keys(roles).map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => handleRoleChange(item)}
              className={`cursor-pointer relative z-10 flex-1 rounded-[10px] px-1.5 py-3 text-[11px] font-semibold uppercase tracking-[0.07em] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3b9eff] ${role === item
                  ? "bg-blue-400/20 text-[#f0f7ff] shadow-[0_0_20px_rgba(59,158,255,0.12)]"
                  : "text-[#7a9bb8] hover:text-[#8ecbff]"
                }`}
              aria-pressed={role === item}
            >
              {item}
            </button>
          ))}
        </div> */}

        <div
          ref={tiltWrapRef}
          className=" [perspective:1100px]"
          onMouseMove={handleTiltMove}
          onMouseLeave={resetTilt}
        >
          <div
            ref={cardRef}
            className="relative overflow-hidden rounded-[20px] border border-blue-400/30 bg-[linear-gradient(165deg,rgba(14,40,72,0.7)_0%,rgba(8,24,48,0.65)_50%,rgba(6,18,38,0.72)_100%)] p-7 shadow-[0_32px_64px_-16px_rgba(0,15,40,0.75),0_0_40px_rgba(59,158,255,0.08)] backdrop-blur-[28px] sm:px-[30px] sm:pb-7 sm:pt-8"
          >
            <div className="pointer-events-none absolute inset-x-0 top-0 z-10 h-[3px] bg-[linear-gradient(90deg,transparent_0%,#228be6_12%,#4dabf7_32%,#0a0a0a_47%,#0a0a0a_53%,#4dabf7_68%,#228be6_88%,transparent_100%)] shadow-[0_0_20px_rgba(59,158,255,0.4)]" />
            <div className="pointer-events-none absolute inset-x-0 top-0 h-[45%] rounded-t-[20px] bg-gradient-to-b from-white/[0.07] via-blue-400/[0.03] to-transparent" />

            <header className="relative z-10 mb-7 text-center">
              <h2 className="font-['Space_Grotesk',sans-serif] text-[22px] font-semibold tracking-wide text-[#f0f7ff]">
                {roles[role].title}
              </h2>
              <p className="mt-1.5 text-xs leading-relaxed text-[#7a9bb8]">
                {roles[role].subtitle}
              </p>
            </header>

            <form className="relative z-10" onSubmit={handleSubmit} autoComplete="on">
              <div className="mb-[18px]">
                <label htmlFor="email" className="mb-1.5 block text-[11px] font-semibold uppercase tracking-wider text-[#8ecbff]">
                  Work Email / ID
                </label>
                <div className="group relative">
                  <Mail className="pointer-events-none absolute left-[13px] top-1/2 h-4 w-4 -translate-y-1/2 text-[#7a9bb8] transition-colors group-focus-within:text-[#4dabf7]" />
                  <input
                    id="email"
                    type="email"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    placeholder="Enter your email"
                    required
                    autoComplete="username"
                    className="w-full rounded-[11px] border border-blue-400/20 bg-[#0a1e3a]/60 py-[13px] pl-[42px] pr-4 text-sm text-[#f0f7ff] shadow-[inset_0_1px_0_rgba(255,255,255,0.04),0_2px_8px_rgba(0,15,40,0.2)] outline-none transition placeholder:text-[#7a9bb8]/60 hover:border-blue-400/40 focus:border-[#3b9eff] focus:bg-[#0e2d55]/70 focus:ring-[3px] focus:ring-blue-400/20"
                  />
                </div>
              </div>

              <div className="mb-[18px]">
                <label htmlFor="password" className="mb-1.5 block text-[11px] font-semibold uppercase tracking-wider text-[#8ecbff]">
                  Password
                </label>
                <div className="group relative">
                  <LockKeyhole className="pointer-events-none absolute left-[13px] top-1/2 z-10 h-4 w-4 -translate-y-1/2 text-[#7a9bb8] transition-colors group-focus-within:text-[#4dabf7]" />
                  <input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                    placeholder="Enter your password"
                    required
                    autoComplete="current-password"
                    className="w-full rounded-[11px] border border-blue-400/20 bg-[#0a1e3a]/60 py-[13px] pl-[42px] pr-[44px] text-sm text-[#f0f7ff] shadow-[inset_0_1px_0_rgba(255,255,255,0.04),0_2px_8px_rgba(0,15,40,0.2)] outline-none transition placeholder:text-[#7a9bb8]/60 hover:border-blue-400/40 focus:border-[#3b9eff] focus:bg-[#0e2d55]/70 focus:ring-[3px] focus:ring-blue-400/20"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((current) => !current)}
                    className="cursor-pointer absolute right-2.5 top-1/2 z-20 flex -translate-y-1/2 items-center justify-center rounded p-1 text-[#7a9bb8] transition hover:text-[#8ecbff] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#3b9eff]"
                    aria-label={showPassword ? "Hide password" : "Show password"}
                  >
                    {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
              </div>

              <div className="mb-6 flex items-center justify-end gap-3 text-xs">
                {/* <label className="flex cursor-pointer select-none items-center gap-2 text-[#7a9bb8] transition hover:text-[#8ecbff]">
                  <input
                    type="checkbox"
                    checked={remember}
                    onChange={(event) => setRemember(event.target.checked)}
                    className="h-4 w-4 accent-[#3b9eff]"
                  />
                  Remember me
                </label> */}
                <button
                  type="button"
                  onClick={() => toast.info("Please contact your administrator to reset your password.")}
                  className="cursor-pointer relative text-[#4dabf7] transition hover:text-[#c5e4ff] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#3b9eff]"
                >
                  Forgot password?
                </button>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="group relative flex w-full items-center justify-center overflow-hidden rounded-xl bg-[linear-gradient(145deg,#4dabf7_0%,#228be6_35%,#1a6fc4_70%,#0f4c8a_100%)] px-5 py-3.5 text-sm font-semibold tracking-wide text-white shadow-[0_6px_20px_rgba(26,111,196,0.45),0_2px_6px_rgba(0,20,50,0.3),inset_0_1px_0_rgba(255,255,255,0.25)] transition duration-300 hover:-translate-y-1 hover:scale-[1.01] hover:shadow-[0_12px_32px_rgba(26,111,196,0.55),0_0_36px_rgba(59,158,255,0.3)] active:translate-y-0 disabled:cursor-wait disabled:opacity-80 cursor-pointer"
              >
                <span className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/25 to-transparent opacity-0 transition group-hover:opacity-100" />
                <span className="relative z-10 flex items-center justify-center gap-2">
                  {loading && <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />}
                  {loading ? "Signing in..." : roles[role].button}
                </span>
              </button>
            </form>

            <div className="relative z-10 mt-5 flex items-center justify-center gap-1.5 text-[10px] tracking-wide text-[#7a9bb8]">
              <ShieldCheck className="h-3.5 w-3.5 text-[#4dabf7]" />
              Enterprise-grade 256-bit encryption
            </div>
          </div>
        </div>

        <footer className="mt-5 text-center text-xs text-[#7a9bb8]">
          Need assistance? Contact{" "}
          <a href="mailto:itsupport@example.com" className="font-medium text-[#4dabf7] transition hover:text-[#c5e4ff]">
            IT Support
          </a>
          <div className="mt-4 flex flex-wrap items-center justify-center gap-2.5">
            <a
              href="https://www.praetorian-pk.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-blue-400/20 bg-[#0a1e3a]/50 px-3.5 py-2 text-sm font-medium text-[#8ecbff] shadow-sm transition hover:-translate-y-0.5 hover:border-blue-400/50 hover:bg-blue-500/20 hover:text-white"
            >
              <ExternalLink size={12} /> Praetorian
            </a>
            <span className="h-[3px] w-[3px] rounded-full bg-[#7a9bb8]/60" />
            <a
              href="https://www.bns-logistics.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-blue-400/20 bg-[#0a1e3a]/50 px-3.5 py-2 text-sm font-medium text-[#8ecbff] shadow-sm transition hover:-translate-y-0.5 hover:border-blue-400/50 hover:bg-blue-500/20 hover:text-white"
            >
              <ExternalLink size={12} /> BNS Logistics
            </a>
          </div>
        </footer>
      </section>

    </main>
  );
}
