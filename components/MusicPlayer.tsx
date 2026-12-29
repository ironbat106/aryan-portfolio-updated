"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { playlist, type MusicTrack } from "@/data/portfolio";

type YTPlayer = {
  playVideo: () => void;
  pauseVideo: () => void;
  loadVideoById: (videoId: string) => void;
  cueVideoById: (videoId: string) => void;
  setVolume: (vol: number) => void;
  mute: () => void;
  unMute: () => void;
  destroy: () => void;
};

type YTNamespace = {
  Player: new (
    el: HTMLElement | string,
    opts: {
      height?: string | number;
      width?: string | number;
      videoId: string;
      playerVars?: Record<string, string | number>;
      events?: {
        onReady?: (e: { target: YTPlayer }) => void;
        onStateChange?: (e: { data: number }) => void;
        onError?: () => void;
      };
    }
  ) => YTPlayer;
  PlayerState: {
    ENDED: number;
    PLAYING: number;
    PAUSED: number;
    BUFFERING: number;
  };
};

declare global {
  interface Window {
    YT?: YTNamespace;
    onYouTubeIframeAPIReady?: () => void;
  }
}

export default function MusicPlayer() {
  const [trackIndex, setTrackIndex] = useState(4); // Default: Dune Golden Path
  const [playing, setPlaying] = useState(false);
  const [loading, setLoading] = useState(false);
  const [volume, setVolume] = useState(0.55);
  const [muted, setMuted] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [embedError, setEmbedError] = useState<string | null>(null);

  const playerRef = useRef<YTPlayer | null>(null);
  const hostRef = useRef<HTMLDivElement | null>(null);
  const pendingPlayRef = useRef(false);
  const trackIndexRef = useRef(trackIndex);
  const volumeRef = useRef(volume);
  const mutedRef = useRef(muted);
  const autoTriedRef = useRef(false);
  const userStoppedRef = useRef(false);

  trackIndexRef.current = trackIndex;
  volumeRef.current = volume;
  mutedRef.current = muted;

  const track: MusicTrack = playlist[trackIndex];
  const effectiveVolume = muted ? 0 : volume;

  const ensurePlayer = useCallback(
    (initialVideoId: string, autoplay: boolean) => {
      if (playerRef.current) {
        setEmbedError(null);
        if (autoplay) {
          setLoading(true);
          playerRef.current.loadVideoById(initialVideoId);
        } else {
          playerRef.current.cueVideoById(initialVideoId);
        }
        return;
      }

      const mount = () => {
        if (!hostRef.current || !window.YT?.Player || playerRef.current) return;
        setLoading(autoplay);
        setEmbedError(null);

        playerRef.current = new window.YT.Player(hostRef.current, {
          height: "1",
          width: "1",
          videoId: initialVideoId,
          playerVars: {
            autoplay: autoplay ? 1 : 0,
            controls: 0,
            disablekb: 1,
            fs: 0,
            modestbranding: 1,
            playsinline: 1,
            rel: 0,
          },
          events: {
            onReady: (e) => {
              e.target.setVolume(Math.round(volumeRef.current * 100));
              if (mutedRef.current) e.target.mute();
              else e.target.unMute();
              if (pendingPlayRef.current || autoplay) {
                pendingPlayRef.current = false;
                e.target.playVideo();
              }
            },
            onStateChange: (e) => {
              const YT = window.YT;
              if (!YT) return;
              if (e.data === YT.PlayerState.PLAYING) {
                setPlaying(true);
                setLoading(false);
                setEmbedError(null);
              } else if (e.data === YT.PlayerState.PAUSED) {
                setPlaying(false);
                setLoading(false);
              } else if (e.data === YT.PlayerState.BUFFERING) {
                setLoading(true);
              } else if (e.data === YT.PlayerState.ENDED) {
                const next = (trackIndexRef.current + 1) % playlist.length;
                setTrackIndex(next);
                setEmbedError(null);
                setLoading(true);
                playerRef.current?.loadVideoById(playlist[next].youtubeId);
              }
            },
            onError: () => {
              setLoading(false);
              setPlaying(false);
              setEmbedError("This track blocks embedded playback. Open on YouTube or skip.");
            },
          },
        });
      };

      if (window.YT?.Player) {
        mount();
        return;
      }

      const prevCallback = window.onYouTubeIframeAPIReady;
      window.onYouTubeIframeAPIReady = () => {
        prevCallback?.();
        mount();
      };

      if (!document.querySelector('script[src="https://www.youtube.com/iframe_api"]')) {
        const tag = document.createElement("script");
        tag.src = "https://www.youtube.com/iframe_api";
        tag.async = true;
        document.body.appendChild(tag);
      }
    },
    []
  );

  useEffect(() => {
    const p = playerRef.current;
    if (!p) return;
    try {
      p.setVolume(Math.round(effectiveVolume * 100));
      if (muted || effectiveVolume === 0) p.mute();
      else p.unMute();
    } catch {
      /* player not ready yet */
    }
  }, [effectiveVolume, muted]);

  useEffect(() => {
    // Attempt autoplay on entry; if browser blocks unmuted autoplay,
    // automatically start on the visitor's very first interaction.
    if (!autoTriedRef.current) {
      autoTriedRef.current = true;
      pendingPlayRef.current = true;
      ensurePlayer(playlist[trackIndexRef.current].youtubeId, true);
    }

    const onFirstInteract = () => {
      if (userStoppedRef.current) return;
      if (playerRef.current) {
        try {
          playerRef.current.unMute();
          playerRef.current.setVolume(Math.round(volumeRef.current * 100));
          playerRef.current.playVideo();
        } catch {
          /* noop */
        }
      } else {
        pendingPlayRef.current = true;
        ensurePlayer(playlist[trackIndexRef.current].youtubeId, true);
      }
      window.removeEventListener("pointerdown", onFirstInteract);
      window.removeEventListener("keydown", onFirstInteract);
    };

    window.addEventListener("pointerdown", onFirstInteract, { once: true });
    window.addEventListener("keydown", onFirstInteract, { once: true });

    return () => {
      window.removeEventListener("pointerdown", onFirstInteract);
      window.removeEventListener("keydown", onFirstInteract);
      try {
        playerRef.current?.destroy();
      } catch {
        /* noop */
      }
      playerRef.current = null;
    };
  }, [ensurePlayer]);

  const togglePlay = () => {
    if (!playerRef.current) {
      userStoppedRef.current = false;
      pendingPlayRef.current = true;
      ensurePlayer(track.youtubeId, true);
      return;
    }

    if (playing) {
      userStoppedRef.current = true;
      playerRef.current.pauseVideo();
      setPlaying(false);
      setLoading(false);
    } else {
      userStoppedRef.current = false;
      setLoading(true);
      setEmbedError(null);
      playerRef.current.playVideo();
    }
  };

  const stepTrack = (delta: number) => {
    const next = (trackIndex + delta + playlist.length) % playlist.length;
    setTrackIndex(next);
    setEmbedError(null);
    if (playerRef.current) {
      setLoading(true);
      playerRef.current.loadVideoById(playlist[next].youtubeId);
    } else if (playing) {
      pendingPlayRef.current = true;
      ensurePlayer(playlist[next].youtubeId, true);
    }
  };

  const selectTrack = (index: number) => {
    setTrackIndex(index);
    setEmbedError(null);
    pendingPlayRef.current = true;
    ensurePlayer(playlist[index].youtubeId, true);
  };

  return (
    <aside className={`music-dock ${expanded ? "is-expanded" : ""} ${playing ? "is-playing" : ""}`} aria-label="Soundtrack player">
      {/* Hidden YouTube audio stream host */}
      <div
        style={{
          position: "fixed",
          width: 1,
          height: 1,
          left: -9999,
          top: -9999,
          opacity: 0,
          pointerEvents: "none",
          overflow: "hidden",
        }}
        aria-hidden="true"
      >
        <div ref={hostRef} />
      </div>

      {expanded && (
        <div className="music-drawer">
          <div className="music-drawer-head">
            <div>
              <span>SOUNDTRACK // {playlist.length} TRACKS</span>
              <small>
                {embedError
                  ? embedError
                  : loading
                  ? "Buffering track from YouTube…"
                  : playing
                  ? "Streaming via YouTube"
                  : "Press play to stream full tracks"}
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
                  aria-label={`Open ${item.title} on YouTube`}
                  title="Open on YouTube"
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
          className={`music-toggle ${playing ? "on" : "pulse"}`}
          onClick={togglePlay}
          aria-label={playing ? "Turn music off" : "Turn music on"}
          title={playing ? "Turn music off" : "Turn music on"}
        >
          {playing ? (
            <span className="eq-bars" aria-hidden="true"><i /><i /><i /></span>
          ) : loading ? (
            <span style={{ fontSize: 12 }}>…</span>
          ) : (
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M8 5v14l11-7z" />
            </svg>
          )}
        </button>

        <button className="music-info" onClick={() => setExpanded((v) => !v)} title="Open playlist">
          <em className="music-kicker">{playing ? "NOW PLAYING" : loading ? "TUNING IN" : "SOUNDTRACK · TAP TO PLAY"}</em>
          <strong>{track.title}</strong>
          <span>{embedError ? "Embed blocked · tap ▴" : track.artist}</span>
        </button>

        <div className="music-controls">
          <button onClick={() => stepTrack(-1)} aria-label="Previous song" title="Previous song">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M6 6h2v12H6zm3.5 6 8.5 6V6z" />
            </svg>
          </button>
          <button onClick={() => stepTrack(1)} aria-label="Next song" title="Next song">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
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
