"use client";

import { useEffect, useRef, useState } from "react";
import { Music2, Pause, Play, Volume2, VolumeX } from "lucide-react";

const HAS_INTRO_AUDIO = process.env.NEXT_PUBLIC_INTRO_AUDIO_AVAILABLE !== "false";
const HAS_FLUTE_AUDIO = process.env.NEXT_PUBLIC_FLUTE_AUDIO_AVAILABLE !== "false";

export default function AudioControls() {
  const introRef = useRef<HTMLAudioElement | null>(null);
  const fluteRef = useRef<HTMLAudioElement | null>(null);
  const [introPlaying, setIntroPlaying] = useState(false);
  const [fluteEnabled, setFluteEnabled] = useState(false);
  const [muted, setMuted] = useState(false);
  const [introAvailable, setIntroAvailable] = useState(HAS_INTRO_AUDIO);
  const [fluteAvailable, setFluteAvailable] = useState(HAS_FLUTE_AUDIO);

  useEffect(() => {
    const intro = HAS_INTRO_AUDIO ? new Audio() : null;
    const flute = HAS_FLUTE_AUDIO ? new Audio() : null;
    introRef.current = intro;
    fluteRef.current = flute;

    if (intro) {
      intro.preload = "none";
      intro.onplay = () => setIntroPlaying(true);
      intro.onpause = () => setIntroPlaying(false);
      intro.onended = () => setIntroPlaying(false);
      intro.onerror = () => {
        setIntroAvailable(false);
        setIntroPlaying(false);
      };
      intro.src = "/audio/intro-voice.mp3";
    }

    if (flute) {
      flute.preload = "none";
      flute.loop = true;
      flute.volume = 0.15;
      flute.onerror = () => {
        setFluteAvailable(false);
        setFluteEnabled(false);
      };
      flute.src = "/audio/flute-bg.mp3";
    }

    return () => {
      if (intro) {
        intro.onplay = null;
        intro.onpause = null;
        intro.onended = null;
        intro.onerror = null;
        intro.pause();
      }
      if (flute) {
        flute.onerror = null;
        flute.pause();
      }
      introRef.current = null;
      fluteRef.current = null;
    };
  }, []);

  useEffect(() => {
    if (introRef.current) introRef.current.muted = muted;
    if (fluteRef.current) {
      fluteRef.current.muted = muted;
      fluteRef.current.volume = introPlaying ? 0.06 : 0.15;
    }
  }, [introPlaying, muted]);

  const toggleIntro = async () => {
    const intro = introRef.current;
    if (!intro || !introAvailable) return;
    if (!intro.paused) {
      intro.pause();
      return;
    }

    if (fluteRef.current) fluteRef.current.volume = 0.06;
    try {
      await intro.play();
    } catch {
      setIntroAvailable(false);
      setIntroPlaying(false);
    }
  };

  const toggleFlute = async () => {
    const flute = fluteRef.current;
    if (!flute || !fluteAvailable) return;
    if (fluteEnabled) {
      flute.pause();
      setFluteEnabled(false);
      return;
    }

    flute.volume = introPlaying ? 0.06 : 0.15;
    try {
      await flute.play();
      setFluteEnabled(true);
    } catch {
      setFluteAvailable(false);
      setFluteEnabled(false);
    }
  };

  return (
    <div className="pointer-events-auto mx-auto mt-7 flex w-fit max-w-full flex-wrap items-center justify-center gap-1.5 rounded-full border border-stone-300/80 bg-white/75 p-1.5 text-[#14161A] shadow-[0_8px_24px_rgba(54,48,35,0.08)] backdrop-blur-md">
      <button
        type="button"
        onClick={toggleIntro}
        disabled={!introAvailable}
        aria-label={introPlaying ? "Pause intro voice" : "Play intro voice"}
        className="inline-flex min-h-9 items-center gap-2 rounded-full px-3 text-xs font-semibold transition-colors hover:bg-teal-50 disabled:cursor-not-allowed disabled:opacity-45"
      >
        {introPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
        {introAvailable ? (introPlaying ? "Pause Intro" : "Play Intro") : "Intro Unavailable"}
      </button>
      <span className="h-5 w-px bg-stone-300" aria-hidden="true" />
      <button
        type="button"
        onClick={toggleFlute}
        disabled={!fluteAvailable}
        aria-pressed={fluteEnabled}
        aria-label={fluteEnabled ? "Turn flute background off" : "Turn flute background on"}
        className="inline-flex min-h-9 items-center gap-2 rounded-full px-3 text-xs font-semibold transition-colors hover:bg-teal-50 disabled:cursor-not-allowed disabled:opacity-45"
      >
        <Music2 className="h-3.5 w-3.5" />
        {fluteAvailable ? `Flute ${fluteEnabled ? "On" : "Off"}` : "Flute Unavailable"}
      </button>
      <span className="h-5 w-px bg-stone-300" aria-hidden="true" />
      <button
        type="button"
        onClick={() => setMuted((current) => !current)}
        aria-pressed={muted}
        aria-label={muted ? "Unmute audio" : "Mute audio"}
        className="inline-flex min-h-9 items-center gap-2 rounded-full px-3 text-xs font-semibold transition-colors hover:bg-teal-50"
      >
        {muted ? <VolumeX className="h-3.5 w-3.5" /> : <Volume2 className="h-3.5 w-3.5" />}
        {muted ? "Unmute" : "Mute"}
      </button>
    </div>
  );
}
