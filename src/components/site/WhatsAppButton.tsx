import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={cn("size-5", className)}>
      <path d="M17.47 14.380c-.3-.15-1.760-.87-2.030-.97-.27-.1-.47-.15-.67.15-.2.3-.770.97-.940 1.160-.170.2-.350.220-.640.070-.3-.15-1.260-.46-2.390-1.480-.880-.790-1.480-1.760-1.650-2.060-.170-.3-.020-.46.130-.610.130-.130.3-.350.450-.520.150-.170.2-.3.3-.5.1-.2.050-.370-.030-.520-.070-.150-.670-1.610-.920-2.210-.240-.580-.490-.5-.670-.510l-.570-.010c-.2 0-.520.070-.790.370-.270.3-1.040 1.020-1.040 2.480 0 1.460 1.070 2.880 1.210 3.070.150.2 2.100 3.200 5.080 4.490.710.310 1.260.490 1.690.630.710.230 1.360.190 1.870.120.570-.090 1.760-.720 2.010-1.410.250-.690.250-1.290.170-1.410-.070-.120-.270-.2-.570-.350zM12.050 21.790h-.010a9.870 9.870 0 0 1-5.030-1.380l-.360-.210-3.740.980 1-3.650-.230-.370a9.860 9.860 0 0 1-1.510-5.260c0-5.450 4.440-9.880 9.890-9.880 2.640 0 5.120 1.030 6.990 2.900a9.830 9.830 0 0 1 2.890 6.990c0 5.450-4.440 9.880-9.890 9.880zm8.410-18.300A11.810 11.810 0 0 0 12.050 0C5.500 0 .160 5.340.160 11.890c0 2.100.550 4.140 1.590 5.950L.060 24l6.300-1.650a11.880 11.880 0 0 0 5.680 1.450h.010c6.550 0 11.890-5.340 11.890-11.890a11.820 11.820 0 0 0-3.480-8.420z" />
    </svg>
  );
}

type Props = {
  href: string;
  children: ReactNode;
  size?: "md" | "lg";
  className?: string;
};

/** A real link that opens WhatsApp (app on phones, WhatsApp Web on computers). */
export function WhatsAppButton({ href, children, size = "md", className }: Props) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-full bg-whatsapp font-semibold text-whatsapp-foreground shadow-whatsapp transition-all duration-300 hover:-translate-y-0.5 hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring active:translate-y-0",
        size === "lg" ? "px-7 py-4 text-base" : "px-5 py-3 text-sm",
        className,
      )}
    >
      <WhatsAppIcon className="shrink-0" />
      <span>{children}</span>
    </a>
  );
}
