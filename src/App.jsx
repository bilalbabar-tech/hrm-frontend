import { AuthLayout } from "./layout/AuthLayout";
import { Route, Routes } from "react-router-dom";
import { DashboardLayout } from "./layout/Dashboard";
import apis from "./apis";
import { useDispatch, useSelector } from "react-redux";
import { useMutation } from "@tanstack/react-query";
import { useEffect } from "react";
import { logout, setUser, endSplashLoading, login } from "./redux/slices/authSlice";
import { LucideLoader } from "lucide-react";
import pasl from "./assets/pasl-logo.png";
import bns from "./assets/bns-logo.png";
import ScrollToTop from "./components/ScrollToTop";

function BrandLogo({ src, alt, className = "" }) {
  return (
    <img
      src={src}
      alt={alt}
      className={`object-contain drop-shadow-[0_8px_28px_rgba(0,0,0,0.55)] transition duration-300 hover:-translate-y-1 hover:scale-105 ${className}`}
    />
  );
}

const root = () => {
  const { isAuthenticated, splashLoading } = useSelector(
    (state) => state.auth
  );

  const dispatch = useDispatch();
  const { mutate: mutateProfile } = useMutation({
    mutationFn: () => apis.getProfile(),
    onError: (error) => {
      console.error("this is fetch profile error", error);
      dispatch(logout());
    },
    onSuccess: ({ data }) => {
      if (data?.success) {
        dispatch(setUser(data.data));
        if (data?.success) {
          dispatch(endSplashLoading(true));
        }
      } else {
        dispatch(logout());
      }
    },
  });

  useEffect(() => {
    const token = localStorage.getItem("token");

    if (token) {
      dispatch(login({ data: { token } }));
    } else {
      dispatch(logout());
      dispatch(endSplashLoading(false));
    }
  }, []);

  useEffect(() => {
    if (isAuthenticated) {
      mutateProfile();
    }
  }, [isAuthenticated]);

  const particles = Array.from({ length: 28 }, (_, index) => ({
    id: index,
    left: `${(index * 37 + 11) % 100}%`,
    top: `${(index * 61 + 7) % 100}%`,
    delay: `${(index % 7) * 0.35}s`,
    duration: `${4 + (index % 6)}s`,
  }));

  return (
    <>
      <ScrollToTop />
      {isAuthenticated && splashLoading ? (
        <div
          className="h-screen flex items-center justify-center gap-4 bg-[#020a14] shadow-[0_0_0_6px_rgba(59,158,255,0.06),0_12px_36px_rgba(0,20,50,0.5)]"
        >
          <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_-10%,rgba(26,111,196,0.28),transparent_55%),radial-gradient(ellipse_55%_45%_at_90%_80%,rgba(15,76,138,0.22),transparent_50%),radial-gradient(ellipse_45%_40%_at_5%_70%,rgba(34,139,230,0.12),transparent_50%),linear-gradient(165deg,#020a14_0%,#041222_40%,#03182e_100%)]" />
            <div className="absolute inset-0 -skew-x-8 scale-[1.15] opacity-[0.07] [mask-image:radial-gradient(ellipse_70%_65%_at_50%_40%,black_10%,transparent_70%)] [background:repeating-linear-gradient(0deg,transparent,transparent_11px,rgba(59,158,255,0.6)_11px,rgba(59,158,255,0.6)_12px)]" />
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_75%_75%_at_50%_50%,transparent_35%,rgba(0,0,0,0.65)_100%)]" />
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
          <div>
            <div className="w-full flex items-center justify-center gap-4">
              {/* {logo && (
              <img
                src={logo || _images.logo}
                alt="App Logo"
                className="object-cover"
              />
            )} */}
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

            </div>
            <div className="flex justify-center mt-10">
              <LucideLoader color="white" size={30} className="animate-spin" />
            </div>
          </div>
        </div>
      ) : (
        <Routes>
          <Route
            exact
            path="/*"
            element={isAuthenticated ? <DashboardLayout /> : <AuthLayout />}
          />
        </Routes>
      )}
    </>
  );
};

export default root;
