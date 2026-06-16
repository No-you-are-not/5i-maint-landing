"use client";

import { useEffect, useRef } from "react";
import { ArrowRight, Check, Factory } from "lucide-react";
import { SIGNUP_URL } from "@/lib/constants";
import { useTranslation } from "@/lib/i18n";

// Ping-pong loop:
// - Forward leg: normal playback. timeupdate flips state when near the end.
// - Reverse leg: paused-seek scrubbing, paced by wall-clock via rAF. Each
//   reverse frame's target = (anchor video time) − (elapsed wall-clock × speed),
//   so the reverse leg runs at a consistent rate regardless of how fast each
//   underlying seek decodes (decode is slow at first, fast once frames are
//   cached — naive rate-locking would make reverse start sluggish and end
//   too fast). A new seek is only issued once the previous `seeked` event
//   has fired, otherwise the browser cancels in-flight seeks and no frame
//   gets painted.
function usePingPongVideo(speed = 1) {
  const ref = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;

    const reduced =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

    video.loop = false;

    let cancelled = false;
    let state: "forward" | "reverse" = "forward";
    let seekInFlight = false;
    let raf = 0;
    let reverseAnchorWall = 0; // performance.now() when reverse leg started
    let reverseAnchorVideo = 0; // video.currentTime when reverse leg started
    const TAIL = 0.08;

    const playForward = () => {
      if (cancelled) return;
      state = "forward";
      video.playbackRate = 1;
      void video.play().catch(() => {});
    };

    const reverseTick = (now: number) => {
      if (cancelled || state !== "reverse") return;
      if (!seekInFlight) {
        const elapsed = (now - reverseAnchorWall) / 1000;
        const target = reverseAnchorVideo - elapsed * speed;
        if (target <= 0) {
          video.currentTime = 0;
          playForward();
          return;
        }
        // Only issue a new seek if the target has actually moved (avoids
        // setting currentTime to its existing value, which doesn't fire seeked).
        if (target < video.currentTime - 0.001) {
          seekInFlight = true;
          video.currentTime = target;
        }
      }
      raf = requestAnimationFrame(reverseTick);
    };

    const enterReverse = () => {
      if (state === "reverse") return;
      state = "reverse";
      video.pause();
      seekInFlight = false;
      reverseAnchorWall = performance.now();
      reverseAnchorVideo = video.currentTime;
      raf = requestAnimationFrame(reverseTick);
    };

    const onSeeked = () => {
      seekInFlight = false;
    };

    const onTimeUpdate = () => {
      const d = video.duration;
      if (!d || !Number.isFinite(d)) return;
      if (state === "forward" && video.currentTime >= d - TAIL) {
        enterReverse();
      }
    };

    const onEnded = () => {
      if (state === "forward") enterReverse();
    };

    const onLoaded = () => {
      if (reduced) {
        video.pause();
        video.currentTime = 0;
        return;
      }
      playForward();
    };

    video.addEventListener("seeked", onSeeked);
    video.addEventListener("timeupdate", onTimeUpdate);
    video.addEventListener("ended", onEnded);
    if (video.readyState >= 1 && Number.isFinite(video.duration)) {
      onLoaded();
    } else {
      video.addEventListener("loadedmetadata", onLoaded, { once: true });
    }

    return () => {
      cancelled = true;
      cancelAnimationFrame(raf);
      video.removeEventListener("seeked", onSeeked);
      video.removeEventListener("timeupdate", onTimeUpdate);
      video.removeEventListener("ended", onEnded);
      video.removeEventListener("loadedmetadata", onLoaded);
    };
  }, [speed]);

  return ref;
}

export default function Hero() {
  const { t } = useTranslation();
  // speed = 1 → reverse runs at the same wall-clock rate as forward.
  const videoRef = usePingPongVideo(1);

  return (
    <header
      id="top"
      style={{
        width: "min(1180px, 94vw)",
        margin: "0 auto",
        padding: "72px 0 8px",
        textAlign: "center",
      }}
    >
      <span
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: 8,
          padding: "7px 16px",
          borderRadius: 9999,
          background: "rgba(255,255,255,0.62)",
          backdropFilter: "blur(16px)",
          WebkitBackdropFilter: "blur(16px)",
          border: "1px solid rgba(255,255,255,0.75)",
          fontSize: "0.78rem",
          fontWeight: 600,
          textTransform: "uppercase",
          letterSpacing: "0.12em",
          color: "#2548B0",
          boxShadow: "0 6px 18px -10px rgba(46,38,120,0.3)",
        }}
      >
        <Factory size={15} /> {t.hero.badge}
      </span>

      <h1
        style={{
          margin: "26px auto 0",
          maxWidth: "18ch",
          fontSize: "clamp(2.5rem, 6.2vw, 4.7rem)",
          fontWeight: 800,
          lineHeight: 1.04,
          letterSpacing: "-0.03em",
          color: "#0F172A",
        }}
      >
        {t.hero.headingLead}{" "}
        <span className="neural-gradient-text">{t.hero.headingHighlight}</span>
      </h1>

      <p
        style={{
          margin: "24px auto 0",
          maxWidth: "60ch",
          fontSize: "clamp(1.05rem, 1.7vw, 1.3rem)",
          lineHeight: 1.55,
          color: "#475569",
        }}
      >
        {t.hero.subheading}
      </p>

      <div className="mt-9 flex flex-wrap gap-3.5 justify-center">
        <a
          href={SIGNUP_URL}
          className="hover:brightness-105 hover:-translate-y-px transition"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 9,
            padding: "15px 30px",
            borderRadius: 9999,
            fontWeight: 600,
            fontSize: "1.05rem",
            color: "#fff",
            background: "var(--neural-grad)",
            boxShadow: "0 10px 30px -8px rgba(91,75,224,0.55)",
          }}
        >
          {t.hero.ctaPrimary} <ArrowRight size={18} />
        </a>
        <a
          href="#platform"
          className="hover:bg-white/95 hover:-translate-y-px transition"
          style={{
            display: "inline-flex",
            alignItems: "center",
            padding: "15px 28px",
            borderRadius: 9999,
            fontWeight: 600,
            fontSize: "1.05rem",
            color: "#0F172A",
            background: "rgba(255,255,255,0.74)",
            backdropFilter: "blur(22px)",
            WebkitBackdropFilter: "blur(22px)",
            border: "1px solid rgba(255,255,255,0.8)",
          }}
        >
          {t.hero.ctaSecondary}
        </a>
      </div>

      <p className="mt-4 text-[0.9rem] text-[#5b6178] flex flex-wrap gap-x-5 gap-y-1.5 justify-center">
        <span className="inline-flex items-center gap-1.5"><Check size={15} color="#10B981" /> {t.hero.trustChecks.free}</span>
        <span className="inline-flex items-center gap-1.5"><Check size={15} color="#10B981" /> {t.hero.trustChecks.noCard}</span>
        <span className="inline-flex items-center gap-1.5"><Check size={15} color="#10B981" /> {t.hero.trustChecks.live}</span>
      </p>

      {/* Hero shot — animation in a clean glass frame, no fake window chrome */}
      <div style={{ position: "relative", margin: "54px auto 0", width: "min(1080px, 96vw)" }}>
        <div
          style={{
            position: "relative",
            zIndex: 2,
            padding: 10,
            borderRadius: 28,
            background: "rgba(255,255,255,0.5)",
            backdropFilter: "blur(22px) saturate(165%)",
            WebkitBackdropFilter: "blur(22px) saturate(165%)",
            border: "1px solid rgba(255,255,255,0.7)",
            boxShadow:
              "0 30px 80px -24px rgba(46,38,120,0.42), inset 0 1px 0 rgba(255,255,255,0.85)",
          }}
        >
          <video
            ref={videoRef}
            src="/hero-animation.mp4"
            muted
            playsInline
            preload="auto"
            aria-hidden="true"
            style={{
              width: "100%",
              height: "auto",
              display: "block",
              borderRadius: 20,
              boxShadow: "0 1px 0 rgba(255,255,255,0.6)",
            }}
          />
        </div>
      </div>
    </header>
  );
}
