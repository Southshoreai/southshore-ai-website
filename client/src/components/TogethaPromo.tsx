import React, { useRef, useState } from 'react';
import { ArrowRight, Play } from 'lucide-react';

export const TOGETHA_INTEREST_LIST_URL = 'https://tally.so/r/o9Bx0M';

export const TogethaPromo: React.FC = () => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [videoUnavailable, setVideoUnavailable] = useState(false);
  const [hasStarted, setHasStarted] = useState(false);

  const startVideo = () => {
    const video = videoRef.current;
    if (!video) return;
    void video.play().catch(() => setVideoUnavailable(true));
  };

  return (
    <section
      className="relative overflow-hidden bg-[#f2edfb] px-4 pb-8 pt-6 sm:px-8 sm:pb-10 sm:pt-8"
      aria-label="Watch the Togetha story"
    >
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_42%,rgba(111,71,198,0.13),transparent_58%)]"
        aria-hidden="true"
      />
      <div className="relative mx-auto w-full max-w-[400px]">
        <figure>
          <div className="relative">
            <video
              ref={videoRef}
              src="/media/togetha-promo.mp4"
              poster="/media/togetha-promo-poster.jpg"
              controls
              playsInline
              preload="metadata"
              width={1080}
              height={1920}
              aria-label="Togetha promo video with captions on screen"
              aria-describedby="togetha-video-note"
              onPlay={() => setHasStarted(true)}
              onPlaying={() => setVideoUnavailable(false)}
              onEnded={() => setHasStarted(false)}
              onError={() => setVideoUnavailable(true)}
              className="block aspect-[9/16] h-auto w-full rounded-2xl bg-[#181227] shadow-[0_20px_50px_rgba(50,31,82,0.18)]"
            >
              Your browser cannot play this video.{' '}
              <a href="/media/togetha-promo.mp4">Open the Togetha video</a>.
            </video>
            {!hasStarted && !videoUnavailable && (
              <button
                type="button"
                onClick={startVideo}
                aria-label="Play the Togetha video"
                aria-describedby="togetha-video-note"
                className="absolute left-1/2 top-1/2 inline-flex -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-2 rounded-2xl bg-[#28365a]/90 p-4 text-white shadow-xl transition hover:bg-[#28365a] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
              >
                <span className="grid h-14 w-14 place-items-center rounded-full bg-white text-[#6f47c6]">
                  <Play className="ml-1 h-6 w-6 fill-current" aria-hidden="true" />
                </span>
                <span className="whitespace-nowrap text-sm font-bold">Play video</span>
              </button>
            )}
          </div>
          <figcaption id="togetha-video-note" className="mt-4 text-center text-sm leading-relaxed text-[#4b4162]">
            The story starts after a short, silent opening. Captions are on screen.
          </figcaption>
        </figure>

        {videoUnavailable && (
          <p role="status" className="mt-4 rounded-lg border border-[#c7b5e5] bg-white p-4 text-sm leading-relaxed text-[#28365a]">
            The video could not start. Use the player controls or{' '}
            <a href="/media/togetha-promo.mp4" className="font-bold underline underline-offset-4">
              open the video directly
            </a>{' '}
            to try again. You can still add your name to the list below.
          </p>
        )}

        <div className="mt-5 text-center">
          <a
            href={TOGETHA_INTEREST_LIST_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-describedby="togetha-video-list-note"
            className="togetha-button w-full bg-[#6f47c6] text-base hover:bg-[#5935a7] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#6f47c6]"
          >
            Add your name to the list <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
          </a>
          <p id="togetha-video-list-note" className="mt-3 text-sm leading-relaxed text-[#4b4162]">
            We’ll email you when Togetha is ready.<br />The list opens in a new tab.
          </p>
        </div>
      </div>
    </section>
  );
};
