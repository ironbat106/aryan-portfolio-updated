"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { playlist, type MusicTrack } from "@/data/portfolio";

type SynthNodes = {
  ctx: AudioContext;
  master: GainNode;
  oscillators: OscillatorNode[];
  lfo: OscillatorNode;
};

export default function MusicPlayer() {
  const [trackIndex, setTrackIndex] = useState(4); // Default: Dune Golden Path
  const [playing, setPlaying] = useState(false);
  const [volume, setVolume] = useState(0.45);
  const [muted, setMuted] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [mode, setMode] = useState<"file" | "ambient">("ambient");
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const synthRef = useRef<SynthNodes | null>(null);

  const track: MusicTrack = playlist[trackIndex];
  const effectiveVolume = muted ? 0 : volume;

  const stopSynth = useCallback(() => {
    if (!synthRef.current) return;
    const { ctx, master, oscillators, lfo } = synthRef.current;
    try {
      const now = ctx.currentTime;
      master.gain.cancelScheduledValues(now);
      master.gain.setValueAtTime(master.gain.value, now);
      master.gain.exponentialRampToValueAtTime(0.0001, now + 0.35);
      window.setTimeout(() => {
        oscillators.forEach((o) => {
          try { o.stop(); } catch { /* noop */ }
        });
        try { lfo.stop(); } catch { /* noop */ }
        ctx.close().catch(() => undefined);
      }, 380);
    } catch {
      ctx.close().catch(() => undefined);
    }
    synthRef.current = null;
  }, []);

  const startSynth = useCallback((freqs: number[], vol: number) => {
    stopSynth();
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;

    const ctx = new AudioCtx();
    const master = ctx.createGain();
    const filter = ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.value = 420;
    filter.Q.value = 1.6;

    const lfo = ctx.createOscillator();
    const lfoGain = ctx.createGain();
    lfo.type = "sine";
    lfo.frequency.value = 0.09;
    lfoGain.gain.value = 160;
    lfo.connect(lfoGain);
    lfoGain.connect(filter.frequency);
    lfo.start();

    master.gain.setValueAtTime(0.0001, ctx.currentTime);
    master.gain.exponentialRampToValueAtTime(Math.max(0.0002, vol * 0.16), ctx.currentTime + 0.7);

    const oscillators = freqs.map((hz, i) => {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = i === 0 ? "sawtooth" : i === 1 ? "triangle" : "sine";
      osc.frequency.value = hz;
      osc.detune.value = i === 0 ? -4 : i === 1 ? 3 : 6;
      g.gain.value = i === 0 ? 0.38 : i === 1 ? 0.32 : 0.22;
      osc.connect(g);
      g.connect(filter);
      osc.start();
      return osc;
    });

    filter.connect(master);
    master.connect(ctx.destination);
    synthRef.current = { ctx, master, oscillators, lfo };
    setMode("ambient");
  }, [stopSynth]);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = effectiveVolume;
    }
    if (synthRef.current) {
      const { ctx, master } = synthRef.current;
      try {
        master.gain.setTargetAtTime(Math.max(0.0001, effectiveVolume * 0.16), ctx.currentTime, 0.08);
      } catch { /* noop */ }
    }
  }, [effectiveVolume]);

  const playTrack = useCallback(async (index: number) => {
    const target = playlist[index];
    const el = audioRef.current;
    stopSynth();

    if (el && target.file) {
      el.src = target.file;
      el.volume = effectiveVolume;
      el.currentTime = 0;
      try {
        await el.play();
        setMode("file");
        setPlaying(true);
        return;
      } catch {
        // File missing or blocked — fall back smoothly to cinematic ambient synth
      }
    }

    startSynth(target.moodHz, effectiveVolume);
    setPlaying(true);
  }, [effectiveVolume, startSynth, stopSynth]);

  const togglePlay = () => {
    if (playing) {
      if (audioRef.current) audioRef.current.pause();
      stopSynth();
      setPlaying(false);
    } else {
      void playTrack(trackIndex);
    }
  };

  const stepTrack = (delta: number) => {
    const next = (trackIndex + delta + playlist.length) % playlist.length;
    setTrackIndex(next);
    if (playing) {
      void playTrack(next);
    }
  };

  const selectTrack = (index: number) => {
    setTrackIndex(index);
    void playTrack(index);
  };

  useEffect(() => {
    return () => {
      stopSynth();
    };
  }, [stopSynth]);

  return (
    <aside className={`music-dock ${expanded ? "is-expanded" : ""} ${playing ? "is-playing" : ""}`} aria-label="Soundtrack player">
      <audio
        ref={audioRef}
        preload="none"
        onEnded={() => stepTrack(1)}
        onTimeUpdate={(e) => {
          // Optional 60-second preview loop if file is longer than 60s
          if (e.currentTarget.currentTime >= 60) {
            stepTrack(1);
          }
        }}
      />

      {expanded && (
        <div className="music-drawer">
          <div className="music-drawer-head">
            <div>
              <span>SOUNDTRACK // {playlist.length} TRACKS</span>
              <small>
                {mode === "file"
                  ? "Playing local audio clip (60s preview)"
                  : "Cinematic ambient mode · open full track below"}
              </small>
            </div>
            <button onClick={() => setExpanded(false)} aria-label="Close playlist">×</button>
          </div>
          <div className="music-list">
            {playlist.map((item, i) => (
              <div key={item.id} className={`music-row ${i === trackIndex ? "active" : ""}`}>
                <button className="music-row-btn" onClick={() => selectTrack(i)}>
                  <span className="music-row-num">{String(i + 1).padStart(2, "0")}</span>
                  <span className="music-row-meta">
                    <strong>{item.title}</strong>
                    <small>{item.artist} · {item.tag}</small>
                  </span>
                </button>
                <a
                  href={item.searchUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="music-row-ext"
                  aria-label={`Search ${item.title} on YouTube`}
                  title="Listen on YouTube"
                >
                  ↗
                </a>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="music-bar">
        <button
          className={`music-toggle ${playing ? "on" : ""}`}
          onClick={togglePlay}
          aria-label={playing ? "Turn music off" : "Turn music on"}
          title={playing ? "Turn music off" : "Turn music on"}
        >
          {playing ? (
            <span className="eq-bars" aria-hidden="true"><i /><i /><i /></span>
          ) : (
            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M8 5v14l11-7z" />
            </svg>
          )}
        </button>

        <button className="music-info" onClick={() => setExpanded((v) => !v)} title="Open playlist">
          <strong>{track.title}</strong>
          <span>{track.artist}</span>
        </button>

        <div className="music-controls">
          <button onClick={() => stepTrack(-1)} aria-label="Previous song" title="Previous song">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M6 6h2v12H6zm3.5 6 8.5 6V6z" />
            </svg>
          </button>
          <button onClick={() => stepTrack(1)} aria-label="Next song" title="Next song">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="m6 18 8.5-6L6 6v12zM16 6v12h2V6h-2z" />
            </svg>
          </button>
        </div>

        <div className="music-volume">
          <button
            onClick={() => setMuted((m) => !m)}
            aria-label={muted ? "Unmute" : "Mute"}
            title={muted ? "Unmute" : "Mute"}
          >
            {muted || volume === 0 ? "✕" : "♪"}
          </button>
          <input
            type="range"
            min="0"
            max="1"
            step="0.01"
            value={effectiveVolume}
            onChange={(e) => {
              setMuted(false);
              setVolume(parseFloat(e.target.value));
            }}
            aria-label="Volume"
          />
        </div>

        <button
          className="music-playlist-btn"
          onClick={() => setExpanded((v) => !v)}
          aria-label="Toggle playlist"
          title="Playlist"
        >
          {expanded ? "▾" : "▴"}
        </button>
      </div>
    </aside>
  );
}
