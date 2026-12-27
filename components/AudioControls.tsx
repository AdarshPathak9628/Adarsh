"use client";

import { forwardRef, useEffect, useImperativeHandle, useRef, useState } from "react";
import { Music2, Pause, Play } from "lucide-react";

const HAS_INTRO_AUDIO = process.env.NEXT_PUBLIC_INTRO_AUDIO_AVAILABLE !== "false";
const HAS_FLUTE_AUDIO = process.env.NEXT_PUBLIC_FLUTE_AUDIO_AVAILABLE !== "false";

const isAutoplayBlocked = (error: unknown) =>
  error instanceof Error && error.name === "NotAllowedError";

export interface AudioControlsHandle {
  toggleMute: () => void;
}

interface AudioControlsProps {
  onMutedChange: (muted: boolean) => void;
}

const AudioControls = forwardRef<AudioControlsHandle, AudioControlsProps>(
  function AudioControls({ onMutedChange }, ref) {
    const introRef = useRef<HTMLAudioElement | null>(null);
    const fluteRef = useRef<HTMLAudioElement | null>(null);
    const mutedRef = useRef(false);
    const sequenceStartedRef = useRef(false);
    const introStartedRef = useRef(false);
    const introEndedRef = useRef(false);
    const introAvailableRef = useRef(HAS_INTRO_AUDIO);
    const fluteAvailableRef = useRef(HAS_FLUTE_AUDIO);
    const startSequenceRef = useRef<() => void>(() => {});
    const startIntroRef = useRef<() => void>(() => {});
    const startFluteRef = useRef<() => void>(() => {});
    const [introPlaying, setIntroPlaying] = useState(false);
    const [introFinished, setIntroFinished] = useState(false);
    const [fluteEnabled, setFluteEnabled] = useState(false);
    const [muted, setMuted] = useState(false);
    const [introAvailable, setIntroAvailable] = useState(HAS_INTRO_AUDIO);
    const [fluteAvailable, setFluteAvailable] = useState(HAS_FLUTE_AUDIO);

    useImperativeHandle(ref, () => ({
      toggleMute: () => {
        const nextMuted = !muted;
        mutedRef.current = nextMuted;
        if (introRef.current) introRef.current.muted = nextMuted;
        if (fluteRef.current) fluteRef.current.muted = nextMuted;
        setMuted(nextMuted);
        onMutedChange(nextMuted);
      },
    }), [muted, onMutedChange]);

    useEffect(() => {
      const intro = HAS_INTRO_AUDIO ? new Audio() : null;
      const flute = HAS_FLUTE_AUDIO ? new Audio() : null;
      let disposed = false;
      let fallbackHandler: ((event: Event) => void) | null = null;
      let fallbackAction: (() => void) | null = null;

      introRef.current = intro;
      fluteRef.current = flute;
      introAvailableRef.current = HAS_INTRO_AUDIO;
      fluteAvailableRef.current = HAS_FLUTE_AUDIO;

      const clearFallback = () => {
        if (!fallbackHandler) return;
        window.removeEventListener("pointerdown", fallbackHandler);
        window.removeEventListener("keydown", fallbackHandler);
        fallbackHandler = null;
        fallbackAction = null;
      };

      const armFallback = (action: () => void) => {
        if (disposed) return;
        fallbackAction = action;
        if (fallbackHandler) return;

        fallbackHandler = (event) => {
          const target = event.target;
          if (target instanceof Element && target.closest("[data-audio-controls]")) return;
          const retry = fallbackAction;
          clearFallback();
          retry?.();
        };

        window.addEventListener("pointerdown", fallbackHandler);
        window.addEventListener("keydown", fallbackHandler);
      };

      const startFlute = () => {
        if (!flute || !fluteAvailableRef.current) return;
        flute.volume = 0.5;
        if (!flute.paused) {
          setFluteEnabled(true);
          return;
        }

        void flute.play().catch((error: unknown) => {
          if (disposed) return;
          if (isAutoplayBlocked(error)) {
            armFallback(startFlute);
            return;
          }
          fluteAvailableRef.current = false;
          setFluteAvailable(false);
          setFluteEnabled(false);
        });
      };

      const startIntro = () => {
        if (!intro || !introAvailableRef.current || introEndedRef.current) {
          sequenceStartedRef.current = true;
          startFlute();
          return;
        }
        if (!intro.paused) return;

        const wasStarted = introStartedRef.current;
        introStartedRef.current = true;
        sequenceStartedRef.current = true;

        void intro.play().catch((error: unknown) => {
          if (disposed) return;
          if (isAutoplayBlocked(error)) {
            introStartedRef.current = wasStarted;
            sequenceStartedRef.current = false;
            armFallback(startSequence);
            return;
          }
          introAvailableRef.current = false;
          setIntroAvailable(false);
          setIntroFinished(true);
          introEndedRef.current = true;
          sequenceStartedRef.current = true;
          startFlute();
        });
      };

      const startSequence = () => {
        if (sequenceStartedRef.current) return;
        if (intro && introAvailableRef.current && !introEndedRef.current) {
          startIntro();
        } else {
          sequenceStartedRef.current = true;
          startFlute();
        }
      };

      startSequenceRef.current = startSequence;
      startIntroRef.current = startIntro;
      startFluteRef.current = startFlute;

      if (intro) {
        intro.preload = "none";
        intro.loop = false;
        intro.muted = mutedRef.current;
        intro.onplay = () => setIntroPlaying(true);
        intro.onpause = () => setIntroPlaying(false);
        intro.onended = () => {
          introEndedRef.current = true;
          setIntroPlaying(false);
          setIntroFinished(true);
          startFlute();
        };
        intro.onerror = () => {
          introAvailableRef.current = false;
          introEndedRef.current = true;
          setIntroAvailable(false);
          setIntroPlaying(false);
          setIntroFinished(true);
          sequenceStartedRef.current = true;
          startFlute();
        };
        intro.src = "/audio/intro-voice.mp3";
      }

      if (flute) {
        flute.preload = "none";
        flute.loop = true;
        flute.volume = 0.5;
        flute.muted = mutedRef.current;
        flute.onplay = () => setFluteEnabled(true);
        flute.onpause = () => setFluteEnabled(false);
        flute.onerror = () => {
          fluteAvailableRef.current = false;
          setFluteAvailable(false);
          setFluteEnabled(false);
        };
        flute.src = "/audio/flute-bg.mp3";
      }

      armFallback(startSequence);
      const autoStartTimer = window.setTimeout(startSequence, 0);

      return () => {
        disposed = true;
        window.clearTimeout(autoStartTimer);
        clearFallback();
        if (intro) {
          intro.onplay = null;
          intro.onpause = null;
          intro.onended = null;
          intro.onerror = null;
          intro.pause();
        }
        if (flute) {
          flute.onplay = null;
          flute.onpause = null;
          flute.onerror = null;
          flute.pause();
        }
        introRef.current = null;
        fluteRef.current = null;
        startSequenceRef.current = () => {};
        startIntroRef.current = () => {};
        startFluteRef.current = () => {};
        sequenceStartedRef.current = false;
        introStartedRef.current = false;
        introEndedRef.current = false;
      };
    }, []);

    const toggleIntro = () => {
      const intro = introRef.current;
      if (!intro || !introAvailable || introFinished) return;
      if (!intro.paused) {
        intro.pause();
        return;
      }
      if (!sequenceStartedRef.current) startSequenceRef.current();
      else startIntroRef.current();
    };

    const toggleFlute = () => {
      const flute = fluteRef.current;
      if (!flute || !fluteAvailable) return;
      if (!sequenceStartedRef.current) {
        startSequenceRef.current();
        return;
      }
      if (!flute.paused) {
        flute.pause();
        return;
      }
      startFluteRef.current();
    };

    useEffect(() => {
      mutedRef.current = muted;
      if (introRef.current) introRef.current.muted = muted;
      if (fluteRef.current) fluteRef.current.muted = muted;
    }, [muted]);

    return (
      <div
        data-audio-controls
        className="pointer-events-auto mx-auto mt-7 flex w-fit max-w-full flex-wrap items-center justify-center gap-1.5 rounded-full border border-stone-300/80 bg-white/75 p-1.5 text-[#14161A] shadow-[0_8px_24px_rgba(54,48,35,0.08)] backdrop-blur-md"
      >
        <button
          type="button"
          onClick={toggleIntro}
          disabled={!introAvailable || introFinished}
          aria-label={introFinished ? "Intro already played" : introPlaying ? "Pause intro voice" : "Play intro voice"}
          className="inline-flex min-h-9 items-center gap-2 rounded-full px-3 text-xs font-semibold transition-colors hover:bg-teal-50 disabled:cursor-not-allowed disabled:opacity-45"
        >
          {introPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
          {!introAvailable ? "Intro Unavailable" : introFinished ? "Intro Played" : introPlaying ? "Pause Intro" : "Play Intro"}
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
      </div>
    );
  },
);

AudioControls.displayName = "AudioControls";

export default AudioControls;
