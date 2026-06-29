"use client";

import { useState, useRef } from "react";
import { motion } from "framer-motion";
import { Play, Pause, Volume2 } from "lucide-react";

interface AudioPreviewProps {
  title: string;
}

/**
 * Simulated audio preview player for a guided coaching-cue track.
 * No external audio file is bundled; this demonstrates the UI/interaction
 * pattern requested in the brief ("embedded audio preview"). Wire `src`
 * on the <audio> element to a real coaching-cue or intro clip in production.
 */
export default function AudioPreview({ title }: AudioPreviewProps) {
  const [playing, setPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const audioRef = useRef<HTMLAudioElement>(null);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  function togglePlay() {
    setPlaying((prev) => {
      const next = !prev;
      if (next) {
        intervalRef.current = setInterval(() => {
          setProgress((p) => {
            if (p >= 100) {
              clearInterval(intervalRef.current!);
              setPlaying(false);
              return 0;
            }
            return p + 0.8;
          });
        }, 80);
      } else if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
      return next;
    });
  }

  return (
    <div className="bg-charcoal border border-white/10 p-5 sm:p-6 flex items-center gap-4">
      <button
        type="button"
        onClick={togglePlay}
        aria-label={playing ? "Pause preview" : "Play preview"}
        className="shrink-0 w-12 h-12 flex items-center justify-center bg-volt text-black hover:scale-105 active:scale-95 transition-transform"
      >
        {playing ? <Pause size={20} className="fill-current" /> : <Play size={20} className="fill-current" />}
      </button>

      <div className="flex-1 min-w-0">
        <p className="text-sm text-offwhite font-medium truncate">
          {title} — Coach Intro Preview
        </p>
        <div className="mt-2 h-1 bg-white/10 relative overflow-hidden">
          <motion.div
            className="absolute inset-y-0 left-0 bg-volt"
            style={{ width: `${progress}%` }}
            transition={{ ease: "linear" }}
          />
        </div>
      </div>

      <Volume2 size={18} className="text-graylight shrink-0 hidden sm:block" />
      <audio ref={audioRef} preload="none" />
    </div>
  );
}
