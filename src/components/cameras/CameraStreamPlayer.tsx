"use client";

import { useEffect, useRef, useState } from "react";
import Hls from "hls.js";
import Image from "next/image";

interface CameraStreamPlayerProps {
  url: string;
  fallbackImage: string;
  isOffline?: boolean;
}

export function CameraStreamPlayer({
  url,
  fallbackImage,
  isOffline = false,
}: CameraStreamPlayerProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || isOffline || !url) return;

    let hls: Hls | null = null;

    const playVideo = async () => {
      try {
        await video.play();
        setIsPlaying(true);
        setHasError(false);
      } catch (err) {
        // Autoplay may be blocked by browser policy until user interacts
        console.log("Autoplay prevented:", err);
      }
    };

    if (video.canPlayType("application/vnd.apple.mpegurl")) {
      // Native support (Safari)
      video.src = url;
      video.addEventListener("loadedmetadata", playVideo);
    } else if (Hls.isSupported()) {
      // Use hls.js
      hls = new Hls({
        enableWorker: true,
        lowLatencyMode: true,
      });

      hls.loadSource(url);
      hls.attachMedia(video);
      hls.on(Hls.Events.MANIFEST_PARSED, playVideo);

      hls.on(Hls.Events.ERROR, function (event, data) {
        if (data.fatal) {
          switch (data.type) {
            case Hls.ErrorTypes.NETWORK_ERROR:
              // try to recover network error
              console.log("fatal network error encountered, try to recover");
              hls?.startLoad();
              break;
            case Hls.ErrorTypes.MEDIA_ERROR:
              console.log("fatal media error encountered, try to recover");
              hls?.recoverMediaError();
              break;
            default:
              // cannot recover
              setHasError(true);
              hls?.destroy();
              break;
          }
        }
      });
    } else {
      setHasError(true);
    }

    return () => {
      if (hls) {
        hls.destroy();
      }
      video.removeEventListener("loadedmetadata", playVideo);
    };
  }, [url, isOffline]);

  if (isOffline || hasError || !url) {
    return (
      <Image
        src={fallbackImage}
        alt="Camera offline or error"
        fill
        className="object-cover"
        sizes="(max-width: 768px) 100vw, 33vw"
      />
    );
  }

  return (
    <>
      <video
        ref={videoRef}
        muted
        playsInline
        autoPlay
        className={`h-full w-full object-cover transition-opacity duration-300 ${
          isPlaying ? "opacity-100" : "opacity-0"
        }`}
      />
      {!isPlaying && (
        <div className="absolute inset-0 flex items-center justify-center bg-slate-900/50">
          <div className="h-6 w-6 animate-spin rounded-full border-2 border-slate-400 border-t-white" />
        </div>
      )}
    </>
  );
}
