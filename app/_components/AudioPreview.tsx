"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";

type Props = {
  src: string;
  title: string;
};

type SoundCloudWidget = {
  bind: (event: string, fn: () => void) => void;
  unbind: (event: string) => void;
  play: () => void;
  pause: () => void;
  seekTo: (time: number) => void;
};

type SoundCloudApi = {
  Widget: {
    Events: {
      READY: string;
      PLAY: string;
      PAUSE: string;
      FINISH: string;
    };
    (iframe: HTMLIFrameElement): SoundCloudWidget;
  };
};

declare global {
  interface Window {
    SC?: SoundCloudApi;
  }
}

let soundCloudApiPromise: Promise<void> | null = null;


function loadSoundCloudApi(): Promise<void> {
  if (typeof window === "undefined") return Promise.reject();

  if (window.SC?.Widget) return Promise.resolve();

  if (soundCloudApiPromise) return soundCloudApiPromise;

  soundCloudApiPromise = new Promise<void>((resolve, reject) => {
    const existing = document.querySelector<HTMLScriptElement>(
      'script[data-sc-widget-api="true"]'
    );

    if (existing) {
      existing.addEventListener("load", () => resolve());
      existing.addEventListener("error", () => reject());
      return;
    }

    const script = document.createElement("script");
    script.src = "https://w.soundcloud.com/player/api.js";
    script.async = true;
    script.dataset.scWidgetApi = "true";

    script.addEventListener("load", () => {
      if (window.SC?.Widget) resolve();
      else reject();
    });
    script.addEventListener("error", () => reject());

    document.head.appendChild(script);
  });

  return soundCloudApiPromise;
}

export default function AudioPreview({ src, title }: Props) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [widgetReady, setWidgetReady] = useState(false);

  const iframeRef = useRef<HTMLIFrameElement | null>(null);
  const widgetRef = useRef<SoundCloudWidget | null>(null);

  // Evita corrida entre carregamento da API/iframe e troca de src
  const instanceIdRef = useRef(0);
  const playRequestedRef = useRef(false);

  const embedUrl = useMemo(() => {
    return `https://w.soundcloud.com/player/?url=${encodeURIComponent(
      src
    )}&auto_play=false&hide_related=true&show_comments=false&show_user=false&show_reposts=false&visual=false`;
  }, [src]);

  useEffect(() => {
    const instanceId = ++instanceIdRef.current;

    let cancelled = false;
    let widget: SoundCloudWidget | null = null;

    async function init() {
      if (!iframeRef.current) return;

      await loadSoundCloudApi();
      if (cancelled) return;
      if (instanceId !== instanceIdRef.current) return;
      if (!window.SC?.Widget) return;

      // Se src mudou, recria o widget do iframe desta instância
      widget = window.SC.Widget(iframeRef.current);
      widgetRef.current = widget;

      setWidgetReady(false);
      setIsPlaying(false);
      playRequestedRef.current = false;

      const events = window.SC.Widget.Events;

      widget.bind(events.READY, () => {
        if (cancelled) return;
        if (instanceId !== instanceIdRef.current) return;

        setWidgetReady(true);

        // Se o usuário clicou antes do READY
        if (playRequestedRef.current) {
          playRequestedRef.current = false;
          widget?.play();
        }
      });

      widget.bind(events.PLAY, () => {
        if (cancelled) return;
        if (instanceId !== instanceIdRef.current) return;
        setIsPlaying(true);
      });

      widget.bind(events.PAUSE, () => {
        if (cancelled) return;
        if (instanceId !== instanceIdRef.current) return;
        setIsPlaying(false);
      });

      widget.bind(events.FINISH, () => {
        if (cancelled) return;
        if (instanceId !== instanceIdRef.current) return;
        setIsPlaying(false);
      });
    }

    init();

    return () => {
      cancelled = true;

      // Invalidar qualquer callback pendente desta instância
      // (instanceIdRef é incrementado no próximo init)

      const w = widgetRef.current;
      widgetRef.current = null;

      // Não tentamos unbind aqui de forma seletiva: em widgets externos,
      // a corrida e o estado interno tornam isso frágil.
      // Ao trocar o iframe/widget, o comportamento esperado é recriação.
      // Mantemos a UI consistente zerando estados.
      setWidgetReady(false);
      setIsPlaying(false);

      // Pausar para evitar som “preso” do widget anterior
      try {
        w?.pause();
      } catch {
        // noop
      }
    };
  }, [embedUrl]);

  const toggle = useCallback(() => {
    const widget = widgetRef.current;
    if (!widget) return;

    if (!widgetReady) {
      playRequestedRef.current = true;
      return;
    }

    if (isPlaying) {
      widget.pause();
      return;
    }

    // Sempre do começo no Play (preview consistente)
    widget.seekTo(0);
    widget.play();
  }, [isPlaying, widgetReady]);


  return (
    <div className="flex items-center justify-between gap-3">
      <iframe
        ref={iframeRef}
        src={embedUrl}
        className="absolute h-0 w-0 opacity-0 pointer-events-none"
        allow="autoplay"
        title={title}
      />

      <div className="min-w-0">
        <div className="text-xs uppercase text-white/50">Preview</div>
        <div className="truncate text-sm text-white/90">{title}</div>
      </div>

      <button
        type="button"
        onClick={toggle}
        className="rounded-full border border-white/20 px-4 py-2 text-sm text-white"
      >
        {isPlaying ? "Pause" : "Play"}
      </button>
    </div>
  );
}

