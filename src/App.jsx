import { useEffect, useState } from "react";
import HeaderWaterEffect from "./components/HeaderWaterEffect.jsx";
import AuroraRibbonEffect from "./effects/AuroraRibbonEffect.jsx";
import BioluminescentEffect from "./effects/BioluminescentEffect.jsx";
import ChromaticCausticsEffect from "./effects/ChromaticCausticsEffect.jsx";
import CircuitPulseEffect from "./effects/CircuitPulseEffect.jsx";
import CloudChamberEffect from "./effects/CloudChamberEffect.jsx";
import EmberSwarmEffect from "./effects/EmberSwarmEffect.jsx";
import FerrofluidEffect from "./effects/FerrofluidEffect.jsx";
import HeatHazeEffect from "./effects/HeatHazeEffect.jsx";
import InkWaterEffect from "./effects/InkWaterEffect.jsx";
import LucumrOriginalEffect from "./effects/LucumrOriginalEffect.jsx";
import LiquidMarbleEffect from "./effects/LiquidMarbleEffect.jsx";
import MatrixGlyphRainEffect from "./effects/MatrixGlyphRainEffect.jsx";
import MoltenMetalEffect from "./effects/MoltenMetalEffect.jsx";
import NeonPlasmaEffect from "./effects/NeonPlasmaEffect.jsx";
import PaperCutWavesEffect from "./effects/PaperCutWavesEffect.jsx";
import PixelGooEffect from "./effects/PixelGooEffect.jsx";
import PrismKaleidoscopeEffect from "./effects/PrismKaleidoscopeEffect.jsx";
import RadarSweepEffect from "./effects/RadarSweepEffect.jsx";
import RainWindowEffect from "./effects/RainWindowEffect.jsx";
import StarWarpEffect from "./effects/StarWarpEffect.jsx";
import SynthwaveGridEffect from "./effects/SynthwaveGridEffect.jsx";
import TopographicDunesEffect from "./effects/TopographicDunesEffect.jsx";

const IDEAS = [
  {
    id: "lucumr-original",
    title: "Lucumr Original Water Header",
    blurb: "Direct React port of the original blue metaball header we copied from lucumr.",
    tip: "Hover panel to trigger the original red accent blobs.",
    Component: LucumrOriginalEffect,
  },
  {
    id: "lava-lamp",
    title: "Glass-Tube Lava Lamp",
    blurb: "Slow convection blobs with heater pulse + hover superheat accents.",
    tip: "Hover the panel to trigger hot pink pockets.",
    Component: HeaderWaterEffect,
  },
  {
    id: "ferrofluid",
    title: "Ferrofluid Magnet Drift",
    blurb: "Dark metallic droplets that chain and snap toward a moving magnetic attractor.",
    tip: "Move the pointer through the field to bend the fluid.",
    Component: FerrofluidEffect,
  },
  {
    id: "neon-plasma",
    title: "Neon Plasma Field",
    blurb: "Additive glowing blobs in layered wave orbits with subtle scanline texture.",
    tip: "Passive loop; best seen on darker screens.",
    Component: NeonPlasmaEffect,
  },
  {
    id: "ink-water",
    title: "Ink in Water",
    blurb: "Dual ink emitters dropping translucent plumes that diffuse and curl.",
    tip: "Watch for plume folding where streams overlap.",
    Component: InkWaterEffect,
  },
  {
    id: "molten-metal",
    title: "Molten Metal River",
    blurb: "Viscous orange river with flowing highlights and occasional hot sparks.",
    tip: "Observe edge turbulence where top/bottom curves shear.",
    Component: MoltenMetalEffect,
  },
  {
    id: "aurora-ribbon",
    title: "Aurora Ribbon",
    blurb: "Multi-band polar light ribbons sweeping over a night sky silhouette.",
    tip: "Look at the overlap zones: that’s additive color blending.",
    Component: AuroraRibbonEffect,
  },
  {
    id: "topographic-dunes",
    title: "Topographic Dunes",
    blurb: "Contour-line landscape with layered parallax drift and warm sand shading.",
    tip: "Fine line density intentionally increases with depth.",
    Component: TopographicDunesEffect,
  },
  {
    id: "pixel-goo",
    title: "Pixel Goo (Retro)",
    blurb: "Low-res metaball simulation rendered into chunky pixel blocks.",
    tip: "Runs on a tiny offscreen buffer and scales up hard.",
    Component: PixelGooEffect,
  },
  {
    id: "bioluminescent",
    title: "Bioluminescent Plankton",
    blurb: "Nocturnal particle bloom with glowing organisms and reactive pulse rings.",
    tip: "Move cursor inside panel to create luminescent wakes.",
    Component: BioluminescentEffect,
  },
  {
    id: "heat-haze",
    title: "Heat-Haze Mirage",
    blurb: "Desert horizon with shimmering thermal bands and wavering atmosphere.",
    tip: "Shimmer comes from stacked line warps, not displacement maps.",
    Component: HeatHazeEffect,
  },
  {
    id: "chromatic-caustics",
    title: "Chromatic Caustics",
    blurb: "Pool-light style caustic ribbons with drifting cyan and teal light wells.",
    tip: "Watch upper layers fold through each other at different frequencies.",
    Component: ChromaticCausticsEffect,
  },
  {
    id: "circuit-pulse",
    title: "Circuit Pulse Grid",
    blurb: "Electric pulses race through a bent grid like a sci-fi motherboard.",
    tip: "Each pulse lane respawns with new speed, hue, and direction.",
    Component: CircuitPulseEffect,
  },
  {
    id: "rain-window",
    title: "Rainy Window Noir",
    blurb: "Fast rain streaks over blurred neon city lights in a moody night scene.",
    tip: "Foreground drops and deep bokeh run at different tempos.",
    Component: RainWindowEffect,
  },
  {
    id: "star-warp",
    title: "Star Warp Tunnel",
    blurb: "Depth-based star tunnel with pointer-steered vanishing point.",
    tip: "Move cursor to bend the jump vector.",
    Component: StarWarpEffect,
  },
  {
    id: "prism-kaleidoscope",
    title: "Prism Kaleidoscope",
    blurb: "Mirrored geometric shards rotating through neon prism gradients.",
    tip: "Symmetry flips every other slice for kaleidoscope motion.",
    Component: PrismKaleidoscopeEffect,
  },
  {
    id: "ember-swarm",
    title: "Ember Swarm",
    blurb: "Hot ember particles ride convection currents through smoky darkness.",
    tip: "Move cursor to drag heat focus and redirect embers.",
    Component: EmberSwarmEffect,
  },
  {
    id: "cloud-chamber",
    title: "Moonlit Cloud Chamber",
    blurb: "Layered moonlit cloud bands drifting at different atmospheric speeds.",
    tip: "Lower layers move faster to fake depth.",
    Component: CloudChamberEffect,
  },
  {
    id: "matrix-glyph-rain",
    title: "Matrix Glyph Rain",
    blurb: "Neon glyph columns with fading trails on a dark terminal sky.",
    tip: "Each column respawns with new speed and trail length.",
    Component: MatrixGlyphRainEffect,
  },
  {
    id: "synthwave-grid",
    title: "Synthwave Sunset Grid",
    blurb: "Retro sunset horizon and perspective neon floor racing into the distance.",
    tip: "The lane lines are time-shifted to fake forward motion.",
    Component: SynthwaveGridEffect,
  },
  {
    id: "liquid-marble",
    title: "Liquid Marble",
    blurb: "Iridescent marbling ribbons flowing like ink suspended in resin.",
    tip: "Each stripe runs its own multi-frequency warp stack.",
    Component: LiquidMarbleEffect,
  },
  {
    id: "radar-sweep",
    title: "Radar Sweep",
    blurb: "Green scope sweep with pulsing blips that flare under the scan cone.",
    tip: "Blips brighten only when angularly close to the sweep beam.",
    Component: RadarSweepEffect,
  },
  {
    id: "paper-cut-waves",
    title: "Paper Cut Waves",
    blurb: "Layered cutout-style hills with handcrafted edge shadows and parallax drift.",
    tip: "Layer speeds increase toward the foreground for depth.",
    Component: PaperCutWavesEffect,
  },
];

function readIdeaFromHash() {
  const hash = window.location.hash.replace("#", "").trim();
  return IDEAS.some((idea) => idea.id === hash) ? hash : IDEAS[0].id;
}

export default function App() {
  const [activeIdeaId, setActiveIdeaId] = useState(readIdeaFromHash);

  useEffect(() => {
    const onHashChange = () => {
      setActiveIdeaId(readIdeaFromHash());
    };

    window.addEventListener("hashchange", onHashChange);
    return () => {
      window.removeEventListener("hashchange", onHashChange);
    };
  }, []);

  useEffect(() => {
    if (window.location.hash !== `#${activeIdeaId}`) {
      window.history.replaceState(null, "", `#${activeIdeaId}`);
    }
  }, [activeIdeaId]);

  const activeIdea = IDEAS.find((idea) => idea.id === activeIdeaId) || IDEAS[0];
  const ActiveEffectComponent = activeIdea.Component;

  return (
    <div className="app-shell">
      <aside className="idea-nav">
        <p className="eyebrow">quick-experiments</p>
        <h1>Animation Concept Lab</h1>
        <p className="nav-copy">One panel per concept. {IDEAS.length} directions. Pick a mood and iterate.</p>

        <ol className="idea-list" aria-label="Animation idea pages">
          {IDEAS.map((idea, index) => (
            <li key={idea.id}>
              <button
                type="button"
                className={`idea-button ${activeIdea.id === idea.id ? "is-active" : ""}`}
                onClick={() => setActiveIdeaId(idea.id)}
              >
                <span className="idea-index">{String(index + 1).padStart(2, "0")}</span>
                <span>{idea.title}</span>
              </button>
            </li>
          ))}
        </ol>
      </aside>

      <main className="idea-main">
        <header className="idea-header">
          <h2>{activeIdea.title}</h2>
          <p>{activeIdea.blurb}</p>
        </header>

        <section className="effect-stage" aria-label={`${activeIdea.title} demo`}>
          <ActiveEffectComponent />
        </section>

        <section className="idea-footer">
          <p>{activeIdea.tip}</p>
          <a href={`#${activeIdea.id}`}>Permalink: #{activeIdea.id}</a>
        </section>
      </main>
    </div>
  );
}
