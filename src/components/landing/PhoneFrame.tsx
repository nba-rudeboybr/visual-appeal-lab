import { ReactNode } from "react";
import { motion } from "framer-motion";

interface PhoneFrameProps {
  children: ReactNode;
  label?: string;
  className?: string;
  delay?: number;
  rotate?: number;
}

export function PhoneFrame({ children, label, className = "", delay = 0, rotate = 0 }: PhoneFrameProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40, rotate: rotate * 0.4 }}
      whileInView={{ opacity: 1, y: 0, rotate }}
      whileHover={{ y: -8, rotate: rotate * 0.5 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, delay, type: "spring", stiffness: 80 }}
      className={`relative ${className}`}
      style={{ transformStyle: "preserve-3d" }}
    >
      {/* glow */}
      <div className="absolute -inset-6 bg-gradient-to-br from-accent/40 via-transparent to-mint/30 blur-3xl opacity-60 -z-10" />

      <div
        className="relative w-[260px] h-[540px] rounded-[44px] p-[6px] bg-gradient-to-b from-zinc-700 via-zinc-900 to-black"
        style={{ boxShadow: "var(--shadow-phone)" }}
      >
        {/* inner bezel */}
        <div className="relative w-full h-full rounded-[38px] overflow-hidden bg-deep">
          {/* dynamic island */}
          <div className="absolute top-2 left-1/2 -translate-x-1/2 w-[90px] h-[26px] bg-black rounded-full z-30 flex items-center justify-end pr-3">
            <div className="w-1.5 h-1.5 rounded-full bg-mint/70" />
          </div>
          {/* screen content */}
          <div className="absolute inset-0 pt-9">{children}</div>
          {/* screen reflection */}
          <div
            className="absolute inset-0 pointer-events-none rounded-[38px]"
            style={{
              background:
                "linear-gradient(135deg, oklch(1 0 0 / 0.08) 0%, transparent 35%, transparent 65%, oklch(1 0 0 / 0.04) 100%)",
            }}
          />
        </div>
      </div>

      {label && (
        <div className="text-center mt-5 text-xs uppercase tracking-[0.25em] text-muted-foreground font-mono">
          {label}
        </div>
      )}
    </motion.div>
  );
}
