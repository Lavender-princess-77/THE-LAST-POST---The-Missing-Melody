import React, { useEffect } from 'react';
import { Home, MailWarning, MapPinOff } from 'lucide-react';

interface Props {
  requestedPath: string;
}

export const NotFoundPage: React.FC<Props> = ({ requestedPath }) => {
  useEffect(() => {
    document.title = '404 — Delivery Not Found · The Last Post';
  }, []);

  return (
    <main
      aria-label="404 Delivery Not Found"
      className="min-h-screen w-full flex items-center justify-center bg-[#FFF1D6] px-4 py-8 text-[#472B30]"
    >
      <section className="w-full max-w-3xl rounded-2xl border-3 border-[#68434A] bg-[#FFF9EB] shadow-2xl overflow-hidden">
        {/* Top Postal Cancellation Strip */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b-2 border-[#68434A] bg-[#F3B8AE]/65 px-5 py-3">
          <div className="flex items-center gap-2">
            <MailWarning className="h-4 w-4 text-[#472B30]" aria-hidden="true" />
            <span className="font-mono-postal text-xs font-bold tracking-wide text-[#472B30]">
              THE LAST POST · HTTP 404 STATUS
            </span>
          </div>
          <span className="font-mono-postal rounded-md border border-[#68434A] bg-[#FFF9EB] px-2.5 py-0.5 text-[11px] font-bold text-[#C96A5E]">
            RETURN TO SENDER
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 items-stretch">
          {/* Themed Illustration Panel */}
          <div className="md:col-span-5 bg-[#E8D2BA] border-b-2 md:border-b-0 md:border-r-2 border-[#68434A] p-6 flex items-center justify-center">
            <svg
              viewBox="0 0 280 260"
              className="w-full max-w-[260px] h-auto"
              role="img"
              aria-label="A lost parcel resting beside a 404 Starlight signpost outside The Little Post Office at night"
            >
              <rect x="8" y="8" width="264" height="244" rx="14" fill="#472B30" />
              <circle cx="222" cy="52" r="20" fill="#F5D989" opacity="0.92" />
              <circle cx="56" cy="46" r="2.5" fill="#FFF9EB" />
              <circle cx="116" cy="34" r="2" fill="#C7B6DB" />
              <circle cx="170" cy="58" r="2" fill="#FFF9EB" />

              {/* Rolling hills */}
              <path
                d="M 8 205 Q 85 170 165 198 T 272 192 L 272 252 L 8 252 Z"
                fill="#A9C5A0"
              />
              <rect x="8" y="218" width="264" height="34" rx="0" fill="#8A5F42" />
              <rect x="8" y="218" width="264" height="3" fill="#472B30" />

              {/* Crooked 404 Signpost */}
              <rect x="64" y="130" width="8" height="90" fill="#68434A" />
              <g transform="rotate(-4 68 136)">
                <rect
                  x="30"
                  y="114"
                  width="86"
                  height="28"
                  rx="5"
                  fill="#FFF9EB"
                  stroke="#472B30"
                  strokeWidth="3"
                />
                <text
                  x="73"
                  y="132"
                  textAnchor="middle"
                  fill="#C96A5E"
                  fontSize="12"
                  fontWeight="700"
                  fontFamily="monospace"
                >
                  ADDR 404
                </text>
              </g>

              {/* Little Post Office Silhouette in Distance */}
              <rect
                x="148"
                y="132"
                width="96"
                height="86"
                fill="#FFF1D6"
                stroke="#472B30"
                strokeWidth="3"
              />
              <polygon
                points="138,136 196,94 254,136"
                fill="#F3B8AE"
                stroke="#472B30"
                strokeWidth="3"
                strokeLinejoin="round"
              />
              <rect
                x="166"
                y="156"
                width="28"
                height="26"
                fill="#F5D989"
                stroke="#472B30"
                strokeWidth="2.5"
              />
              <line x1="180" y1="156" x2="180" y2="182" stroke="#472B30" strokeWidth="2" />
              <line x1="166" y1="169" x2="194" y2="169" stroke="#472B30" strokeWidth="2" />
              <rect
                x="206"
                y="162"
                width="24"
                height="56"
                fill="#B98A60"
                stroke="#472B30"
                strokeWidth="2.5"
              />

              {/* Lost Parcel #404 */}
              <g transform="translate(88, 186)">
                <rect
                  x="0"
                  y="0"
                  width="42"
                  height="30"
                  rx="4"
                  fill="#FFF9EB"
                  stroke="#472B30"
                  strokeWidth="2.5"
                />
                <path d="M21 0 V30 M0 15 H42" stroke="#C7B6DB" strokeWidth="4" />
                <circle cx="21" cy="15" r="5" fill="#F3B8AE" stroke="#472B30" strokeWidth="2" />
              </g>

              {/* Drifting Question-Marked Letter */}
              <g className="animate-letter-drift">
                <rect
                  x="110"
                  y="68"
                  width="34"
                  height="24"
                  rx="3"
                  fill="#FFF9EB"
                  stroke="#472B30"
                  strokeWidth="2.5"
                />
                <path d="M110 68 L127 81 L144 68" fill="none" stroke="#C96A5E" strokeWidth="2.2" />
                <text
                  x="154"
                  y="74"
                  fill="#F5D989"
                  fontSize="16"
                  fontWeight="700"
                  fontFamily="monospace"
                >
                  ?
                </text>
              </g>
            </svg>
          </div>

          {/* Copy & Return Action */}
          <div className="md:col-span-7 p-6 sm:p-8 flex flex-col justify-between gap-6">
            <div className="space-y-3">
              <div className="inline-flex items-center gap-1.5 font-mono-postal text-xs font-bold text-[#C96A5E]">
                <MapPinOff className="h-3.5 w-3.5" aria-hidden="true" />
                <span>UNDELIVERABLE ROUTE</span>
              </div>

              <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#472B30]">
                404 — DELIVERY NOT FOUND
              </h1>

              <p className="text-sm leading-relaxed text-[#472B30]/90">
                The address you tried to reach does not exist in our postal registry, so your letter could not be delivered.
              </p>

              <div className="rounded-xl border-2 border-[#68434A]/40 bg-[#FFF1D6] px-4 py-3 text-xs space-y-1">
                <p className="font-mono-postal font-bold text-[#68434A]">
                  REQUESTED ADDRESS
                </p>
                <p
                  className="font-mono-postal text-sm font-semibold text-[#472B30] break-all"
                  title={requestedPath}
                >
                  {requestedPath}
                </p>
              </div>

              <p className="text-xs leading-relaxed text-[#68434A]">
                Check the spelling of the address or return to The Little Post Office at <code className="font-mono-postal font-semibold">/</code> to begin your postal adventure.
              </p>
            </div>

            <div className="pt-2">
              <a
                href="/"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl border-2 border-[#472B30] bg-[#F5D989] px-6 py-3.5 text-sm font-bold text-[#472B30] hover:bg-[#EACA72] transition-colors shadow-[0_3px_0_#472B30] active:translate-y-0.5 active:shadow-none whitespace-nowrap"
              >
                <Home className="h-4 w-4" aria-hidden="true" />
                <span>RETURN TO POST OFFICE</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};
