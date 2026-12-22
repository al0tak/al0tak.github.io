import { useEffect, type CSSProperties } from "react";
import { navigate } from "astro:transitions/client";
import clickMe from "./click-me.png";
import { BlueprintLettering, OutlineLettering, SolidLettering } from "./lettering";
import { useSheetMotion, type SheetView } from "./use-sheet-motion";
import "./sheet.css";

interface SheetProps {
  view: SheetView;
}

const CARD = { width: 600, height: 360 };
const CARD_RADIUS = 22;
/** Layers stacked to give the card its thickness, 1px apart. */
const THICKNESS = 11;
const PERSPECTIVE = 1400;
/** The lettering's top: this far above the card's middle, and this far down the opened page. */
const NAME_ABOVE_MIDDLE = 132;
const NAME_TOP_ON_PAGE = 72;

// Flat shapes on the 120px grid, positioned from the middle of the page.
const SHAPES: CSSProperties[] = [
  { left: -348, top: -228, width: 120, height: 120, background: "var(--yellow)" },
  { left: 252, top: -84, width: 120, height: 120, background: "var(--violet)", borderRadius: "0 120px 0 0" },
  { left: -108, top: 132, width: 120, height: 120, background: "var(--green)", clipPath: "polygon(0 0, 0 100%, 100% 100%)" },
  { left: 204, top: 84, width: 192, height: 192, background: "var(--peach)", borderRadius: "50%" },
  { left: -420, top: 84, width: 240, height: 120, background: "var(--sky)", borderRadius: 60 },
  { left: -60, top: -276, width: 120, height: 120, background: "var(--pink)", borderRadius: "0 0 120px 0" },
];

const mix = (from: number, to: number, share: number) => from + (to - from) * share;
const clamp = (v: number) => Math.max(0, Math.min(1, v));
const px = (v: number) => `${v.toFixed(2)}px`;
const pct = (v: number) => `${(100 * v).toFixed(1)}%`;
const shade = (alpha: number) => `rgb(20 26 34 / ${alpha.toFixed(3)})`;
const white = (alpha: number) => `rgb(255 255 255 / ${alpha.toFixed(3)})`;

/**
 * The sheet of grid paper behind every page. It persists across navigation: each page passes its
 * `view`, and when that changes the sheet animates there from wherever it is.
 */
export function Sheet({ view }: SheetProps) {
  const { pose, open, cardHandlers } = useSheetMotion(view);
  const { lift, blueprint, paper, tiltX, tiltY, glareX, glareY } = pose;
  const closed = 1 - open;

  useEffect(() => {
    if (view === "card") return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") navigate("/");
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [view]);

  // The page's grid, the shapes and the card's grid all travel with the lettering, so they read as
  // one sheet. 100cqh is the page's height; the card's height is 360px closed and 100cqh open.
  const nameOffset = mix(-NAME_ABOVE_MIDDLE, NAME_TOP_ON_PAGE, open);
  const pageShift = `calc(${(-50 * open * open).toFixed(3)}cqh + ${px(NAME_ABOVE_MIDDLE + nameOffset - (CARD.height / 2) * open * closed)})`;
  const cardGridTop = `calc(${(50 * open * closed).toFixed(3)}cqh + ${px((CARD.height / 2) * closed * closed + nameOffset - 48)})`;

  // At rest the card is frosted glass; touched or opened it is paper.
  const tint = mix(mix(0.55, 1, paper), 1, open);
  const blur = mix(mix(20, 0, paper), 30, open);
  const filter = tint > 0.995 ? "none" : `blur(${px(blur)}) saturate(1.8)`;

  // A faint diagonal sheen that follows the cursor across the raised card.
  const band = 50 + ((glareX - 50) / 90 + ((glareY - 50) / 90) * 0.6) * 70;
  const sheen = shade(0.045 * lift * closed);

  // The rim and 3D stacking only matter while it is still a card.
  const solid = open < 0.2;
  const front = THICKNESS / 2;
  // The face sits `front` px toward the viewer, which perspective enlarges. Scaled back, the resting
  // card covers exactly 5 x 3 grid squares.
  const flatten = solid ? (PERSPECTIVE - front * closed) / PERSPECTIVE : 1;

  return (
    <div className="sheet">
      <div className="sheet-grid" style={{ backgroundPosition: `50% calc(50% + ${pageShift})` }} />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2"
        style={{ opacity: clamp(1 - open / 0.4).toFixed(3), transform: `translateY(${pageShift})` }}
      >
        {SHAPES.map((shape) => (
          <div key={shape.background as string} className="absolute" style={shape} />
        ))}
        <img
          src={clickMe.src}
          alt=""
          width={144}
          height={150}
          className="absolute max-w-none"
          style={{ left: 156, top: -348 }}
        />
      </div>

      <div className="pointer-events-none absolute inset-0" style={{ perspective: PERSPECTIVE }}>
        <div
          className="absolute"
          style={{
            inset: `calc((50% - ${CARD.height / 2}px) * ${closed.toFixed(5)}) calc((50% - ${CARD.width / 2}px) * ${closed.toFixed(5)})`,
            transformStyle: solid ? "preserve-3d" : "flat",
            transform:
              open >= 1
                ? "none"
                : `scale(${(mix(1, 1.05, lift) * flatten).toFixed(5)}) rotateX(${tiltX.toFixed(2)}deg) rotateY(${tiltY.toFixed(2)}deg)`,
          }}
        >
          {solid && (
            <div
              aria-hidden="true"
              className="absolute inset-0"
              style={{ transformStyle: "preserve-3d", opacity: clamp(1 - open / 0.2).toFixed(3) }}
            >
              {Array.from({ length: THICKNESS }, (_, i) => {
                const last = i === THICKNESS - 1;
                return (
                  <div
                    key={i}
                    className="absolute inset-0"
                    style={{
                      borderRadius: CARD_RADIUS,
                      background: white(0.04),
                      border: `1.5px solid color-mix(in srgb, var(--rim) ${last ? "70%" : "38.5%"}, transparent)`,
                      transform: `translateZ(${px(front - i)})`,
                      // Flat on the page the card casts no shadow; raised, it drops lower and spreads.
                      boxShadow: last
                        ? `0 ${px(mix(3, 46, lift))} ${px(mix(8, 64, lift))} ${shade(0.12 * lift)}, 0 ${px(mix(1, 18, lift))} ${px(mix(2, 26, lift))} ${shade(0.05 * lift)}`
                        : "none",
                    }}
                  />
                );
              })}
            </div>
          )}

          <div
            className="absolute inset-0 overflow-hidden"
            style={{
              borderRadius: px(CARD_RADIUS * closed),
              transform: solid ? `translateZ(${px(front * closed)})` : "none",
              background: [
                `linear-gradient(115deg, ${sheen} ${(band - 40).toFixed(1)}%, transparent ${band.toFixed(1)}%, ${sheen} ${(band + 40).toFixed(1)}%)`,
                `linear-gradient(180deg, ${white(0.25 * closed)} 0%, transparent 45%)`,
                `color-mix(in srgb, color-mix(in srgb, var(--card-paper) ${pct(closed)}, var(--paper)) ${pct(tint)}, transparent)`,
              ].join(", "),
              WebkitBackdropFilter: filter,
              backdropFilter: filter,
              boxShadow: `inset 0 1px 0 ${white(0.95 * closed)}, inset 0 0 0 1px ${white(0.45 * closed)}, inset 0 -1px 0 rgb(0 0 0 / ${(0.05 * closed).toFixed(3)}), 0 0 0 0.5px rgb(0 0 0 / ${(0.14 * closed).toFixed(3)})`,
            }}
          >
            <div className="sheet-grid" style={{ opacity: blueprint.toFixed(3), backgroundPosition: `50% ${cardGridTop}` }} />
            <div className="sheet-grid" style={{ opacity: open.toFixed(3), backgroundPosition: `50% ${cardGridTop}` }} />
            <h1
              aria-label="Artem Trubin"
              className="absolute h-[264px] w-[504px] *:absolute *:inset-0"
              style={{ left: "calc(50% - 252px)", top: `calc(${(50 * closed).toFixed(3)}% + ${px(nameOffset)})` }}
            >
              <div style={{ opacity: ((1 - blueprint) * closed).toFixed(3) }}>
                <SolidLettering />
              </div>
              <div style={{ opacity: blueprint.toFixed(3) }}>
                <BlueprintLettering />
              </div>
              <div style={{ opacity: open.toFixed(3) }}>
                <OutlineLettering />
              </div>
            </h1>
          </div>
        </div>
      </div>

      {/* Both links stay flat and still above the sheet, so the hover area doesn't move with the card. */}
      <a
        href="/home/"
        aria-label="Artem Trubin: open"
        data-astro-prefetch="load"
        draggable={false}
        inert={view !== "card"}
        className="absolute top-1/2 left-1/2 -translate-1/2 rounded-[22px] outline-offset-4 outline-(--ink) select-none focus-visible:outline-2"
        style={{ ...CARD, WebkitTouchCallout: "none" }}
        {...cardHandlers}
      />
      <a
        href="/"
        data-astro-prefetch="load"
        inert={view === "card"}
        className="absolute top-6 left-6 rounded-full bg-(--pill) px-3.5 py-2 text-sm leading-normal outline-offset-3 outline-(--ink) focus-visible:outline-2"
        style={{ opacity: clamp((open - 0.6) / 0.4).toFixed(3) }}
      >
        ← Back
      </a>
    </div>
  );
}
