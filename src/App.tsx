/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { BrandIcon } from './components/BrandIcons';
import { ParticleOverlay } from './components/ParticleOverlay';
import { STUDIO_CHANNELS } from './data/channels';
import { ambientMusic } from './utils/ambientMusic';
import backdropImg from './assets/images/hero_cryzen_studio_1795415519144.jpg';

const LOGO_SRC = `${import.meta.env.BASE_URL}assets/aistudio/Chibi_Horned_Avatar_in_Red_Glow_27002ed5.png`;
const BACKDROP_SRC = backdropImg;

export default function App() {
  const [entered, setEntered] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [logoError, setLogoError] = useState(false);
  const [backdropError, setBackdropError] = useState(false);

  useEffect(() => {
    return () => {
      ambientMusic.dispose();
    };
  }, []);

  const handleEnter = () => {
    if (entered) return;
    setEntered(true);
    ambientMusic.start();
    setIsMuted(ambientMusic.isMuted());
  };

  const handleToggleAudio = () => {
    const nextMuted = ambientMusic.toggleMute();
    setIsMuted(nextMuted);
  };

  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-zinc-950 text-zinc-50 select-none">
      {/* Fullscreen scenic backdrop */}
      {!backdropError ? (
        <img
          src={BACKDROP_SRC}
          alt=""
          aria-hidden="true"
          referrerPolicy="no-referrer"
          onError={() => setBackdropError(true)}
          className={`fixed inset-0 h-full w-full object-cover transition-[filter,transform] duration-700 ease-out ${
            entered ? 'scale-100 blur-[2px] brightness-75' : 'scale-110 blur-2xl brightness-30'
          }`}
        />
      ) : (
        <div
          aria-hidden="true"
          className="fixed inset-0 bg-gradient-to-br from-zinc-950 via-red-950/35 to-zinc-950"
        />
      )}

      {/* Atmospheric contrast tint */}
      <div
        aria-hidden="true"
        className={`fixed inset-0 transition-colors duration-700 ${
          entered
            ? 'bg-gradient-to-b from-black/35 via-red-950/15 to-black/55'
            : 'bg-black/70'
        }`}
      />

      {/* Subtle drifting particles */}
      <ParticleOverlay />

      {/* Stage 1: Click to Enter Gate */}
      {!entered && (
        <button
          type="button"
          onClick={handleEnter}
          className="fixed inset-0 z-30 flex h-full w-full cursor-pointer items-center justify-center bg-transparent px-6 text-center focus-visible:outline-none"
          aria-label="Click to enter Cryzen Studio"
        >
          <span className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-white transition-transform duration-150 hover:scale-105">
            click to enter...
          </span>
        </button>
      )}

      {/* Stage 2: Main Bio-Link Studio Card */}
      {entered && (
        <>
          {/* Top-left Audio Control */}
          <button
            type="button"
            onClick={handleToggleAudio}
            aria-label={isMuted ? 'Unmute background music' : 'Mute background music'}
            title={isMuted ? 'Unmute music' : 'Mute music'}
            className="fixed top-5 left-5 z-30 flex h-11 w-11 items-center justify-center rounded-xl border border-white/15 bg-black/40 text-white/90 backdrop-blur-md transition-all duration-150 hover:border-white/30 hover:bg-black/60 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            {isMuted ? (
              <VolumeX className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Volume2 className="h-5 w-5" aria-hidden="true" />
            )}
          </button>

          <main className="relative z-20 flex min-h-screen w-full items-center justify-center px-4 py-12">
            <section
              aria-label="Cryzen Studio profile"
              className="w-full max-w-md rounded-3xl border border-white/15 bg-black/40 px-7 py-10 text-center shadow-2xl backdrop-blur-xl sm:px-10 sm:py-11"
            >
              {/* Circular Avatar Logo */}
              <div className="mx-auto h-24 w-24 overflow-hidden rounded-full border-2 border-red-500/60 bg-zinc-900 shadow-lg shadow-red-950/40">
                {logoError ? (
                  <div className="flex h-full w-full items-center justify-center font-display text-2xl font-bold text-red-400">
                    CS
                  </div>
                ) : (
                  <img
                    src={LOGO_SRC}
                    alt="Cryzen Studio logo"
                    referrerPolicy="no-referrer"
                    onError={() => setLogoError(true)}
                    className="h-full w-full object-cover"
                  />
                )}
              </div>

              {/* Studio Name */}
              <h1 className="mt-4 font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
                Cryzen Studio
              </h1>

              {/* Italic Quote */}
              <p className="mt-2 text-sm italic leading-relaxed text-zinc-100/90">
                &ldquo;Just me, my edits, and late-night memories&rdquo;
              </p>

              {/* Compact Inner Profile Box */}
              <div className="mt-6 inline-flex items-center gap-3.5 rounded-2xl border border-white/15 bg-white/10 px-4 py-2.5 text-left backdrop-blur-md">
                <div className="h-10 w-10 overflow-hidden rounded-full border border-white/25 bg-zinc-900 shrink-0">
                  {logoError ? (
                    <div className="flex h-full w-full items-center justify-center font-display text-xs font-bold text-red-400">
                      CS
                    </div>
                  ) : (
                    <img
                      src={LOGO_SRC}
                      alt=""
                      aria-hidden="true"
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover"
                    />
                  )}
                </div>
                <div className="min-w-0">
                  <p className="font-display text-sm font-semibold text-white leading-tight truncate">
                    cryzenplayz
                  </p>
                  <p className="mt-0.5 text-xs italic text-zinc-200/80 truncate">
                    Creator &amp; Editor
                  </p>
                </div>
              </div>

              {/* 4 Social Icon Links: YouTube, Discord, Instagram, Threads */}
              <nav
                aria-label="Cryzen Studio social links"
                className="mt-7 flex items-center justify-center gap-4 sm:gap-5"
              >
                {STUDIO_CHANNELS.map((channel) => (
                  <a
                    key={channel.id}
                    href={channel.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={channel.name}
                    title={`${channel.name} (${channel.handle})`}
                    className="group relative flex h-12 w-12 items-center justify-center rounded-xl text-white/90 transition-all duration-150 ease-[cubic-bezier(0.16,1,0.3,1)] hover:scale-110 hover:bg-white/10 hover:text-white active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  >
                    <BrandIcon id={channel.id} className="h-7 w-7 drop-shadow-sm" />
                  </a>
                ))}
              </nav>
            </section>
          </main>
        </>
      )}
    </div>
  );
}
