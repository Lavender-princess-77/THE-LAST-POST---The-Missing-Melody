import React, { useEffect, useState } from 'react';
import { FastForward, ChevronRight, Sparkles } from 'lucide-react';
import { audioEngine } from '../audio/audioEngine';

interface Props {
  reducedMotion: boolean;
  onFinish: () => void;
}

interface SceneMeta {
  id: number;
  label: string;
  caption: string;
  durationMs: number;
}

const SCENES: SceneMeta[] = [
  {
    id: 1,
    label: 'SCENE 1 · ADDRESS REVEALED',
    caption: 'The four melody fragments weave together, illuminating the faded parcel label: Clara Finch · 404 Starlight Lane.',
    durationMs: 4000,
  },
  {
    id: 2,
    label: 'SCENE 2 · THE POST OFFICE',
    caption: 'The brass bell chimes across The Little Post Office. Warm lanterns ignite as the vintage postal truck rolls out.',
    durationMs: 4000,
  },
  {
    id: 3,
    label: 'SCENE 3 · THE JOURNEY',
    caption: 'Down cobbled evening lanes, past singing gardens and glowing street lamps, Parcel #404 travels to music.',
    durationMs: 4800,
  },
  {
    id: 4,
    label: 'SCENE 4 · STARLIGHT LANE',
    caption: 'The truck slows beside the crooked lantern sign. With Parcel #404 in hand, the postmaster walks to the porch.',
    durationMs: 4200,
  },
  {
    id: 5,
    label: 'SCENE 5 · THE DELIVERY',
    caption: 'THE MISSING MELODY HAS FINALLY FOUND ITS HOME.',
    durationMs: 5200,
  },
];

export const DeliveryCinematic: React.FC<Props> = ({ reducedMotion, onFinish }) => {
  const [sceneIdx, setSceneIdx] = useState(0);
  const [scrollTick, setScrollTick] = useState(0);

  const currentScene = SCENES[sceneIdx];

  // Auto-advance scenes
  useEffect(() => {
    const dur = reducedMotion ? Math.max(currentScene.durationMs, 4600) : currentScene.durationMs;
    const timer = window.setTimeout(() => {
      if (sceneIdx < SCENES.length - 1) {
        setSceneIdx((prev) => prev + 1);
      } else {
        onFinish();
      }
    }, dur);
    return () => window.clearTimeout(timer);
  }, [currentScene.durationMs, onFinish, reducedMotion, sceneIdx]);

  // Smooth scrolling animation tick for Scene 3 when reducedMotion is off
  useEffect(() => {
    if (reducedMotion || sceneIdx !== 2) return;
    let raf = 0;
    const start = performance.now();
    const step = (now: number) => {
      setScrollTick((now - start) / 1000);
      raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [reducedMotion, sceneIdx]);

  // Synced Web Audio cues per scene
  useEffect(() => {
    if (sceneIdx === 0) {
      audioEngine.playSfx('delivery');
    } else if (sceneIdx === 1) {
      audioEngine.playSfx('bell');
    } else if (sceneIdx === 2) {
      audioEngine.playFinaleMelody();
    } else if (sceneIdx === 3) {
      audioEngine.playSfx('step');
    } else if (sceneIdx === 4) {
      audioEngine.playSfx('success');
      window.setTimeout(() => audioEngine.playFinaleMelody(), 350);
    }
  }, [sceneIdx]);

  // Helper offsets for Scene 3 parallax loop
  const roadOffset = (scrollTick * 110) % 60;
  const lampOffset = (scrollTick * 82) % 160;
  const hillOffset = (scrollTick * 28) % 240;
  const truckBounce = reducedMotion ? 0 : Math.sin(scrollTick * 9) * 1.8;

  return (
    <div className="w-full max-w-3xl rounded-2xl border-3 border-[#68434A] bg-[#FFF9EB] shadow-2xl overflow-hidden">
      {/* Top cinematic bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b-2 border-[#68434A] bg-[#472B30] px-4 py-2.5 text-[#FFF9EB]">
        <div className="flex items-center gap-2">
          <Sparkles className="h-4 w-4 text-[#F5D989]" aria-hidden="true" />
          <span className="font-mono-postal text-xs font-bold tracking-wide text-[#F5D989]">
            {currentScene.label}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1.5 mr-2" aria-label="Scene progress">
            {SCENES.map((s, idx) => (
              <button
                key={s.id}
                type="button"
                onClick={() => setSceneIdx(idx)}
                aria-label={`Jump to Scene ${idx + 1}`}
                className={`h-2.5 rounded-full transition-all ${
                  idx === sceneIdx
                    ? 'w-6 bg-[#F5D989]'
                    : idx < sceneIdx
                    ? 'w-2.5 bg-[#A9C5A0]'
                    : 'w-2.5 bg-[#FFF9EB]/35'
                }`}
              />
            ))}
          </div>
          <button
            type="button"
            onClick={onFinish}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#FFF9EB]/40 bg-[#68434A] px-3 py-1 text-xs font-bold text-[#FFF9EB] hover:bg-[#F3B8AE] hover:text-[#472B30] transition-colors whitespace-nowrap"
          >
            <FastForward className="h-3.5 w-3.5" />
            <span>Skip Cinematic</span>
          </button>
        </div>
      </div>

      {/* Animated Pixel/Storybook Stage */}
      <div className="bg-[#362024] p-3 sm:p-5 flex items-center justify-center">
        <svg
          viewBox="0 0 520 260"
          className="w-full max-w-[660px] h-auto rounded-xl border-2 border-[#68434A] bg-[#472B30]"
          role="img"
          aria-label={currentScene.caption}
        >
          {/* SCENE 1: ADDRESS REVEALED */}
          {sceneIdx === 0 && (
            <g>
              <rect x="0" y="0" width="520" height="260" fill="#472B30" />
              <circle cx="90" cy="48" r="2" fill="#FFF9EB" opacity="0.7" />
              <circle cx="430" cy="54" r="3" fill="#F5D989" opacity="0.8" />
              <circle cx="385" cy="36" r="2" fill="#C7B6DB" opacity="0.8" />
              {/* Glowing Parcel #404 Tag */}
              <rect
                x="88"
                y="42"
                width="344"
                height="176"
                rx="12"
                fill="#FFF1D6"
                stroke="#F5D989"
                strokeWidth="4"
              />
              <rect
                x="100"
                y="54"
                width="320"
                height="152"
                rx="8"
                fill="#FFF9EB"
                stroke="#68434A"
                strokeWidth="2"
                strokeDasharray="6 4"
              />
              <text x="122" y="80" fill="#68434A" fontSize="11" fontWeight="700" fontFamily="monospace">
                MIDNIGHT POST · PARCEL #404
              </text>
              {/* Wax seal */}
              <circle cx="380" cy="84" r="18" fill="#F3B8AE" stroke="#68434A" strokeWidth="2.5" />
              <text x="380" y="90" textAnchor="middle" fill="#472B30" fontSize="16" fontWeight="700">
                ♪
              </text>

              <text x="122" y="122" fill="#472B30" fontSize="22" fontWeight="700" fontFamily="serif">
                Clara Finch
              </text>
              <text x="122" y="152" fill="#5B7E52" fontSize="16" fontWeight="700" fontFamily="monospace">
                404 Starlight Lane
              </text>
              <text x="122" y="180" fill="#68434A" fontSize="13" fontStyle="italic" fontFamily="serif">
                “House of Unfinished Songs”
              </text>

              <text
                x="72"
                y="95"
                fill="#F5D989"
                fontSize="24"
                className={reducedMotion ? '' : 'animate-float-slow'}
              >
                ♪
              </text>
              <text
                x="438"
                y="165"
                fill="#C7E1CF"
                fontSize="24"
                className={reducedMotion ? '' : 'animate-letter-drift'}
              >
                ♫
              </text>
            </g>
          )}

          {/* SCENE 2: THE POST OFFICE & VINTAGE TRUCK */}
          {sceneIdx === 1 && (
            <g>
              <rect x="0" y="0" width="520" height="260" fill="#472B30" />
              <circle cx="440" cy="48" r="22" fill="#F5D989" />
              <path d="M0 190 Q130 155 260 185 T520 178 L520 260 L0 260 Z" fill="#6D9264" />
              <rect x="0" y="205" width="520" height="55" fill="#8A5F42" />
              <rect x="0" y="205" width="520" height="4" fill="#472B30" />

              {/* Little Post Office Cottage */}
              <rect x="52" y="92" width="185" height="114" fill="#FFF1D6" stroke="#472B30" strokeWidth="3" />
              <polygon points="36,96 144,36 252,96" fill="#F3B8AE" stroke="#472B30" strokeWidth="3" />
              <rect x="76" y="118" width="52" height="42" fill="#F5D989" stroke="#472B30" strokeWidth="2.5" />
              <line x1="102" y1="118" x2="102" y2="160" stroke="#472B30" strokeWidth="2" />
              <line x1="76" y1="139" x2="128" y2="139" stroke="#472B30" strokeWidth="2" />
              <rect x="155" y="128" width="40" height="78" fill="#B98A60" stroke="#472B30" strokeWidth="2.5" />
              {/* Glowing Bell */}
              <circle cx="144" cy="78" r="10" fill="#F5D989" stroke="#472B30" strokeWidth="2" />
              <text x="144" y="60" textAnchor="middle" fill="#F5D989" fontSize="12" fontWeight="700">
                DING! ♪
              </text>

              {/* Vintage Postal Truck Pulling Out */}
              <g transform="translate(275, 146)">
                {/* Headlight cone */}
                <polygon points="148,38 225,18 225,58" fill="#F5D989" opacity="0.26" />
                <rect x="8" y="8" width="96" height="48" rx="6" fill="#FFF9EB" stroke="#472B30" strokeWidth="3" />
                <rect x="8" y="28" width="96" height="10" fill="#F3B8AE" />
                <path d="M104 18 H134 L148 34 V56 H104 Z" fill="#C7E1CF" stroke="#472B30" strokeWidth="3" />
                <rect x="110" y="22" width="22" height="14" fill="#FFF1D6" stroke="#472B30" strokeWidth="2" />
                <text x="56" y="24" textAnchor="middle" fill="#472B30" fontSize="10" fontWeight="700" fontFamily="monospace">
                  POST #404
                </text>
                <circle cx="34" cy="58" r="11" fill="#472B30" />
                <circle cx="34" cy="58" r="4" fill="#F5D989" />
                <circle cx="122" cy="58" r="11" fill="#472B30" />
                <circle cx="122" cy="58" r="4" fill="#F5D989" />
              </g>
            </g>
          )}

          {/* SCENE 3: THE ANIMATED JOURNEY */}
          {sceneIdx === 2 && (
            <g>
              <rect x="0" y="0" width="520" height="260" fill="#472B30" />
              {/* Stars & Moon */}
              <circle cx="430" cy="45" r="20" fill="#F5D989" />
              <circle cx="80" cy="34" r="2.5" fill="#FFF9EB" />
              <circle cx="170" cy="50" r="2" fill="#C7B6DB" />
              <circle cx="290" cy="30" r="2.5" fill="#FFF9EB" />
              <circle cx="360" cy="60" r="2" fill="#F5D989" />

              {/* Parallax Distant Hills & Houses */}
              <g transform={`translate(${-hillOffset}, 0)`}>
                {[0, 240, 480, 720].map((hx) => (
                  <g key={hx} transform={`translate(${hx}, 0)`}>
                    <path d="M0 175 Q120 120 240 175 L240 200 L0 200 Z" fill="#6D9264" />
                    <rect x="75" y="132" width="44" height="32" fill="#E8D2BA" stroke="#472B30" strokeWidth="2" />
                    <polygon points="70,134 97,114 124,134" fill="#C96A5E" stroke="#472B30" strokeWidth="2" />
                    <rect x="89" y="142" width="12" height="10" fill="#F5D989" />
                  </g>
                ))}
              </g>

              {/* Foreground Meadow & Street Lamps + Trees */}
              <rect x="0" y="172" width="520" height="26" fill="#A9C5A0" />
              <g transform={`translate(${-lampOffset}, 0)`}>
                {[0, 160, 320, 480, 640].map((lx) => (
                  <g key={lx} transform={`translate(${lx}, 0)`}>
                    {/* Tree */}
                    <rect x="44" y="146" width="8" height="28" fill="#8A5F42" />
                    <circle cx="48" cy="138" r="18" fill="#5B7E52" />
                    <circle cx="43" cy="133" r="3" fill="#F3B8AE" />
                    <circle cx="53" cy="140" r="3" fill="#F3B8AE" />
                    {/* Glowing Street Lamp */}
                    <rect x="118" y="122" width="4" height="52" fill="#472B30" />
                    <circle cx="120" cy="120" r="16" fill="#F5D989" opacity="0.22" />
                    <rect x="114" y="114" width="12" height="12" rx="3" fill="#F5D989" stroke="#472B30" strokeWidth="2" />
                  </g>
                ))}
              </g>

              {/* Road */}
              <rect x="0" y="196" width="520" height="64" fill="#7C6265" />
              <rect x="0" y="196" width="520" height="4" fill="#472B30" />
              <g transform={`translate(${-roadOffset}, 0)`}>
                {Array.from({ length: 12 }).map((_, idx) => (
                  <rect
                    key={idx}
                    x={idx * 60}
                    y="224"
                    width="30"
                    height="5"
                    rx="2"
                    fill="#F5D989"
                    opacity="0.75"
                  />
                ))}
              </g>

              {/* Vintage Postal Truck Driving */}
              <g transform={`translate(185, ${142 + truckBounce})`}>
                <polygon points="150,38 250,15 250,62" fill="#F5D989" opacity="0.28" />
                {/* Musical trail */}
                <text x="-28" y="18" fill="#F5D989" fontSize="18">♪</text>
                <text x="-54" y="34" fill="#C7E1CF" fontSize="16">♫</text>
                <text x="-76" y="12" fill="#C7B6DB" fontSize="15">✦</text>

                <rect x="8" y="8" width="98" height="48" rx="6" fill="#FFF9EB" stroke="#472B30" strokeWidth="3" />
                <rect x="8" y="28" width="98" height="10" fill="#F3B8AE" />
                <path d="M106 18 H136 L150 34 V56 H106 Z" fill="#C7E1CF" stroke="#472B30" strokeWidth="3" />
                <rect x="112" y="22" width="22" height="14" fill="#FFF1D6" stroke="#472B30" strokeWidth="2" />
                <text x="57" y="24" textAnchor="middle" fill="#472B30" fontSize="10" fontWeight="700" fontFamily="monospace">
                  POST #404
                </text>
                <circle cx="34" cy="58" r="11" fill="#472B30" />
                <circle cx="34" cy="58" r="4" fill="#F5D989" />
                <circle cx="124" cy="58" r="11" fill="#472B30" />
                <circle cx="124" cy="58" r="4" fill="#F5D989" />
              </g>
            </g>
          )}

          {/* SCENE 4: ARRIVAL AT 404 STARLIGHT LANE */}
          {sceneIdx === 3 && (
            <g>
              <rect x="0" y="0" width="520" height="260" fill="#472B30" />
              <circle cx="88" cy="48" r="18" fill="#F5D989" />
              <path d="M0 185 Q180 155 360 180 T520 175 L520 260 L0 260 Z" fill="#A9C5A0" />

              {/* Crooked 404 Signpost */}
              <rect x="218" y="132" width="6" height="62" fill="#8A5F42" />
              <rect x="186" y="124" width="76" height="22" rx="4" fill="#FFF9EB" stroke="#472B30" strokeWidth="2.5" />
              <text x="224" y="138" textAnchor="middle" fill="#472B30" fontSize="8" fontWeight="700" fontFamily="monospace">
                404 STARLIGHT LN
              </text>

              {/* Parked Truck on Left */}
              <g transform="translate(26, 148)">
                <rect x="8" y="8" width="90" height="44" rx="6" fill="#FFF9EB" stroke="#472B30" strokeWidth="3" />
                <rect x="8" y="26" width="90" height="9" fill="#F3B8AE" />
                <path d="M98 18 H124 L136 32 V52 H98 Z" fill="#C7E1CF" stroke="#472B30" strokeWidth="3" />
                <circle cx="32" cy="54" r="10" fill="#472B30" />
                <circle cx="114" cy="54" r="10" fill="#472B30" />
              </g>

              {/* Cottage on Right */}
              <rect x="318" y="92" width="150" height="106" fill="#FFF1D6" stroke="#472B30" strokeWidth="3" />
              <polygon points="304,96 393,38 482,96" fill="#F3B8AE" stroke="#472B30" strokeWidth="3" />
              <rect x="342" y="122" width="40" height="36" fill="#E8D2BA" stroke="#472B30" strokeWidth="2.5" />
              <rect x="404" y="126" width="34" height="72" fill="#8A5F42" stroke="#472B30" strokeWidth="2.5" />

              {/* Postal Worker Walking with Parcel #404 */}
              <g transform="translate(258, 158)" className={reducedMotion ? '' : 'animate-float-slow'}>
                <rect x="4" y="12" width="16" height="16" rx="3" fill="#F5D989" stroke="#472B30" strokeWidth="2" />
                <rect x="4" y="0" width="16" height="12" rx="3" fill="#FFE4CA" stroke="#472B30" strokeWidth="2" />
                <rect x="3" y="-2" width="18" height="5" fill="#F3B8AE" stroke="#472B30" strokeWidth="2" />
                {/* Parcel #404 in hands */}
                <rect x="16" y="14" width="14" height="11" rx="2" fill="#FFF1D6" stroke="#472B30" strokeWidth="2" />
                <path d="M23 14 V25 M16 19.5 H30" stroke="#C7B6DB" strokeWidth="2" />
              </g>
            </g>
          )}

          {/* SCENE 5: THE DELIVERY & LIGHTS UP */}
          {sceneIdx === 4 && (
            <g>
              <rect x="0" y="0" width="520" height="260" fill="#472B30" />
              <circle cx="430" cy="46" r="22" fill="#F5D989" />
              <circle cx="90" cy="42" r="2.5" fill="#FFF9EB" />
              <circle cx="160" cy="64" r="2" fill="#C7B6DB" />
              <circle cx="240" cy="36" r="3" fill="#F5D989" />
              <path d="M0 190 Q150 160 300 185 T520 178 L520 260 L0 260 Z" fill="#A9C5A0" />

              {/* House of Unfinished Songs — Window Lit Bright Golden! */}
              <rect x="170" y="80" width="190" height="118" fill="#FFF1D6" stroke="#472B30" strokeWidth="3.5" />
              <polygon points="152,85 265,24 378,85" fill="#F3B8AE" stroke="#472B30" strokeWidth="3.5" />
              {/* Warm Glowing Window */}
              <rect x="195" y="112" width="56" height="44" fill="#F5D989" stroke="#472B30" strokeWidth="3" />
              <line x1="223" y1="112" x2="223" y2="156" stroke="#472B30" strokeWidth="2.5" />
              <line x1="195" y1="134" x2="251" y2="134" stroke="#472B30" strokeWidth="2.5" />
              {/* Open Door with Clara Finch receiving Parcel */}
              <rect x="282" y="116" width="44" height="82" fill="#F5D989" stroke="#472B30" strokeWidth="3" />
              {/* Clara silhouette in doorway */}
              <circle cx="304" cy="144" r="8" fill="#68434A" />
              <rect x="295" y="152" width="18" height="28" rx="4" fill="#C7B6DB" stroke="#472B30" strokeWidth="2" />
              {/* Parcel #404 */}
              <rect x="296" y="162" width="16" height="12" rx="2" fill="#FFF9EB" stroke="#472B30" strokeWidth="2" />
              <path d="M304 162 V174 M296 168 H312" stroke="#C96A5E" strokeWidth="2" />

              {/* Floating Violin Music Notes */}
              <text x="128" y="88" fill="#F5D989" fontSize="26" className={reducedMotion ? '' : 'animate-float-slow'}>
                ♪
              </text>
              <text x="260" y="54" fill="#C7E1CF" fontSize="24" className={reducedMotion ? '' : 'animate-letter-drift'}>
                ♫
              </text>
              <text x="392" y="86" fill="#C7B6DB" fontSize="24" className={reducedMotion ? '' : 'animate-float-slow'}>
                ✦
              </text>
              <text x="148" y="138" fill="#F3B8AE" fontSize="20" className={reducedMotion ? '' : 'animate-letter-drift'}>
                ♪
              </text>
            </g>
          )}
        </svg>
      </div>

      {/* Caption & Manual Controls */}
      <div className="p-4 sm:p-5 space-y-3 bg-[#FFF9EB] border-t-2 border-[#68434A]">
        <div className="text-center space-y-1">
          <p
            className={`font-medium text-[#472B30] ${
              sceneIdx === 4 ? 'font-display text-lg sm:text-xl font-bold' : 'text-sm'
            }`}
          >
            {currentScene.caption}
          </p>
          {sceneIdx === 4 && (
            <p className="font-mono-postal text-xs font-bold tracking-wider text-[#5B7E52]">
              DELIVERY COMPLETE — 404
            </p>
          )}
        </div>

        <div className="flex items-center justify-between gap-3">
          <span className="font-mono-postal text-xs text-[#68434A]">
            Scene {sceneIdx + 1} of {SCENES.length}
          </span>
          <button
            type="button"
            onClick={() => {
              if (sceneIdx < SCENES.length - 1) {
                setSceneIdx(sceneIdx + 1);
              } else {
                onFinish();
              }
            }}
            className="inline-flex items-center gap-1.5 rounded-xl border-2 border-[#472B30] bg-[#F5D989] px-4 py-2 text-xs font-bold text-[#472B30] hover:bg-[#EACA72] whitespace-nowrap"
          >
            <span>{sceneIdx < SCENES.length - 1 ? 'Next Scene' : 'View Delivery Summary'}</span>
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
