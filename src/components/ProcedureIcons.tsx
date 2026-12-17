/**
 * Two-tone line icons for the Procedures section (24px grid, Lucide-style strokes).
 * Colors come from the site palette: cardiac-light = anatomy (vessels, heart, valves),
 * light-teal = device, workshop-blue-light = vein.
 * Schematic illustrations drawn for this site; not taken from any icon set.
 */
import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

function Base({ children, ...props }: IconProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      {children}
    </svg>
  );
}

/** Coronary tree under X-ray imaging */
export const CoronaryAngiographyIcon = (props: IconProps) => (
  <Base {...props}>
    <path d="M3 7V4h3M18 4h3v3M21 17v3h-3M6 20H3v-3" className="text-light-teal" stroke="currentColor" />
    <path d="M7.5 5.5c2.5 2.5 3.5 5.5 3.5 9s1.3 4.2 3 4.5" className="text-cardiac-light" stroke="currentColor" />
    <path d="M10.4 9.6c2.6-.3 4.8.6 6.6 2.9" className="text-cardiac-light" stroke="currentColor" />
    <path d="M11 13.6c-1.8.7-3 2-3.6 3.9" className="text-cardiac-light" stroke="currentColor" />
    <path d="M14.2 10.4c.6-1.6 1.6-2.8 3.3-3.4" className="text-cardiac-light" stroke="currentColor" />
  </Base>
);

/** Catheter entering the heart */
export const HeartCathIcon = (props: IconProps) => (
  <Base {...props}>
    <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" className="text-cardiac-light" stroke="currentColor" />
    <path d="M12 23v-9c0-2.6 3.5-2.6 3.5 0" className="text-light-teal" stroke="currentColor" />
  </Base>
);

/** Pressure gauge over a narrowed artery */
export const FfrIcon = (props: IconProps) => (
  <Base {...props}>
    <path d="M5 13a7 7 0 0 1 14 0" className="text-light-teal" stroke="currentColor" />
    <path d="M12 13l3.5-3.5" className="text-light-teal" stroke="currentColor" />
    <circle cx="12" cy="13" r="1.2" className="text-light-teal" fill="currentColor" stroke="none" />
    <path d="M3 17h5q4 1.6 8 0h5" className="text-cardiac-light" stroke="currentColor" />
    <path d="M3 21.5h5q4-1.6 8 0h5" className="text-cardiac-light" stroke="currentColor" />
  </Base>
);

/** Ultrasound catheter inside an artery cross-section */
export const IvusIcon = (props: IconProps) => (
  <Base {...props}>
    <circle cx="12" cy="12" r="9.5" className="text-cardiac-light" stroke="currentColor" />
    <circle cx="12" cy="12" r="1.6" className="text-light-teal" fill="currentColor" stroke="none" />
    <path d="M14.5 9.5a3.5 3.5 0 0 1 0 5M9.5 9.5a3.5 3.5 0 0 0 0 5" className="text-light-teal" stroke="currentColor" />
    <path d="M16.7 7.3a6.6 6.6 0 0 1 0 9.4M7.3 7.3a6.6 6.6 0 0 0 0 9.4" className="text-light-teal" stroke="currentColor" />
  </Base>
);

/** Light-based imaging probe inside an artery cross-section */
export const OctIcon = (props: IconProps) => (
  <Base {...props}>
    <circle cx="12" cy="12" r="9.5" className="text-cardiac-light" stroke="currentColor" />
    <circle cx="12" cy="12" r="5.5" strokeDasharray="1.6 1.9" className="text-light-teal" stroke="currentColor" />
    <circle cx="12" cy="12" r="1.6" className="text-light-teal" fill="currentColor" stroke="none" />
    <path d="M12 12l6.2-6.2" className="text-light-teal" stroke="currentColor" />
  </Base>
);

/** Stent inside an artery */
export const DesIcon = (props: IconProps) => (
  <Base {...props}>
    <path d="M2 5h20M2 19h20" className="text-cardiac-light" stroke="currentColor" />
    <path d="M4 8.5h16M4 15.5h16" className="text-light-teal" stroke="currentColor" />
    <path d="M4 8.5l2.67 7 2.67-7 2.66 7 2.67-7 2.67 7 2.66-7" className="text-light-teal" stroke="currentColor" />
  </Base>
);

/** Wire crossing a total occlusion */
export const CtoIcon = (props: IconProps) => (
  <Base {...props}>
    <path d="M2 7h20M2 17h20" className="text-cardiac-light" stroke="currentColor" />
    <rect x="11" y="7" width="4.5" height="10" className="text-cardiac-light" fill="currentColor" fillOpacity={0.28} stroke="currentColor" />
    <path d="M2 12h18.5c1 0 1.5-.8 1.5-1.8" className="text-light-teal" stroke="currentColor" />
  </Base>
);

/** Stent in the left main artery */
export const LeftMainIcon = (props: IconProps) => (
  <Base {...props}>
    <path d="M4 2v20" className="text-cardiac-light" stroke="currentColor" />
    <path d="M4 11h5.5l9-6.5M9.5 11l9 7" className="text-cardiac-light" stroke="currentColor" />
    <rect x="5" y="9.6" width="4" height="2.8" rx="0.5" className="text-light-teal" stroke="currentColor" />
    <path d="M6.3 9.6v2.8M7.7 9.6v2.8" className="text-light-teal" stroke="currentColor" />
  </Base>
);

/** Stents at an artery bifurcation */
export const BifurcationIcon = (props: IconProps) => (
  <Base {...props}>
    <path d="M12 22v-9M12 13L6.5 3M12 13l5.5-10" className="text-cardiac-light" stroke="currentColor" />
    <rect x="-1.6" y="-3.2" width="3.2" height="6.4" rx="0.6" transform="translate(12 17.6)" className="text-light-teal" stroke="currentColor" />
    <path d="M10.4 16.5h3.2M10.4 18.7h3.2" className="text-light-teal" stroke="currentColor" />
    <rect x="-1.6" y="-3" width="3.2" height="6" rx="0.6" transform="translate(15.6 6.8) rotate(28.8)" className="text-light-teal" stroke="currentColor" />
    <path d="M14.2 5.6l2.8 1.5M13.4 7.1l2.8 1.5" className="text-light-teal" stroke="currentColor" />
  </Base>
);

/** Rotating burr inside an artery */
export const RotablatorIcon = (props: IconProps) => (
  <Base {...props}>
    <path d="M2 5h20M2 19h20" className="text-cardiac-light" stroke="currentColor" />
    <ellipse cx="11" cy="12" rx="4.6" ry="3.2" className="text-light-teal" stroke="currentColor" />
    <path d="M2 12h4.4" className="text-light-teal" stroke="currentColor" />
    <circle cx="9.5" cy="11" r="0.7" className="text-light-teal" fill="currentColor" stroke="none" />
    <circle cx="12" cy="13" r="0.7" className="text-light-teal" fill="currentColor" stroke="none" />
    <circle cx="13" cy="10.6" r="0.7" className="text-light-teal" fill="currentColor" stroke="none" />
    <circle cx="10" cy="13.4" r="0.7" className="text-light-teal" fill="currentColor" stroke="none" />
    <path d="M18 8.6a4.6 4.6 0 0 1 0 6.8" className="text-light-teal" stroke="currentColor" />
    <path d="M17.2 15.6l.8-.2-.1.9" className="text-light-teal" stroke="currentColor" />
  </Base>
);

/** Lithotripsy balloon with sound waves */
export const IvlIcon = (props: IconProps) => (
  <Base {...props}>
    <path d="M2 4h20M2 20h20" className="text-cardiac-light" stroke="currentColor" />
    <rect x="6" y="3.2" width="3" height="1.6" rx="0.5" className="text-cardiac-light" fill="currentColor" stroke="none" />
    <rect x="14" y="19.2" width="3.5" height="1.6" rx="0.5" className="text-cardiac-light" fill="currentColor" stroke="none" />
    <ellipse cx="12" cy="12" rx="6" ry="2.8" className="text-light-teal" stroke="currentColor" />
    <path d="M2 12h20" className="text-light-teal" stroke="currentColor" />
    <path d="M7.5 7.2q4.5-2.2 9 0M7.5 16.8q4.5 2.2 9 0" className="text-light-teal" stroke="currentColor" />
  </Base>
);

/** Angioplasty balloon inside an artery */
export const BalloonIcon = (props: IconProps) => (
  <Base {...props}>
    <path d="M2 5h20M2 19h20" className="text-cardiac-light" stroke="currentColor" />
    <ellipse cx="12" cy="12" rx="6.5" ry="3.6" className="text-light-teal" stroke="currentColor" />
    <path d="M2 12h20" className="text-light-teal" stroke="currentColor" />
    <path d="M9 10.6v2.8M15 10.6v2.8" className="text-light-teal" stroke="currentColor" />
  </Base>
);

/** Drug-coated balloon */
export const DcbIcon = (props: IconProps) => (
  <Base {...props}>
    <path d="M2 5h20M2 19h20" className="text-cardiac-light" stroke="currentColor" />
    <ellipse cx="12" cy="12" rx="6.5" ry="3.6" className="text-light-teal" stroke="currentColor" />
    <path d="M2 12h5.5M16.5 12H22" className="text-light-teal" stroke="currentColor" />
    <circle cx="9" cy="10.8" r="0.75" className="text-cardiac-light" fill="currentColor" stroke="none" />
    <circle cx="12" cy="10.4" r="0.75" className="text-cardiac-light" fill="currentColor" stroke="none" />
    <circle cx="15" cy="10.8" r="0.75" className="text-cardiac-light" fill="currentColor" stroke="none" />
    <circle cx="10.5" cy="13.4" r="0.75" className="text-cardiac-light" fill="currentColor" stroke="none" />
    <circle cx="13.5" cy="13.4" r="0.75" className="text-cardiac-light" fill="currentColor" stroke="none" />
  </Base>
);

/** Aspiration catheter removing a clot */
export const ThrombectomyIcon = (props: IconProps) => (
  <Base {...props}>
    <path d="M2 5h20M2 19h20" className="text-cardiac-light" stroke="currentColor" />
    <path d="M15.8 9c1.4-1.3 4-.9 4.3 1.3.3 2-.6 4-2.6 4.4-1.8.4-3.7-.4-3.9-2.1-.1-1.4.9-2.4 2.2-3.6z" className="text-cardiac-light" fill="currentColor" fillOpacity={0.28} stroke="currentColor" />
    <path d="M2 8.8h9.5M2 15.2h9.5" className="text-light-teal" stroke="currentColor" />
    <path d="M10 12H4.5m1.8-1.6L4.5 12l1.8 1.6" className="text-light-teal" stroke="currentColor" />
  </Base>
);

/** Transcatheter aortic valve */
export const TavrIcon = (props: IconProps) => (
  <Base {...props}>
    <circle cx="12" cy="12" r="10" strokeDasharray="2.1 1.6" className="text-light-teal" stroke="currentColor" />
    <circle cx="12" cy="12" r="7" className="text-cardiac-light" stroke="currentColor" />
    <path d="M12 12V5M12 12l-6.06 3.5M12 12l6.06 3.5" className="text-cardiac-light" stroke="currentColor" />
  </Base>
);

/** Crossing from the vena cava to the aorta */
export const TranscavalIcon = (props: IconProps) => (
  <Base {...props}>
    <path d="M3 2v20M8 2v20" className="text-workshop-blue-light" stroke="currentColor" />
    <path d="M16 2v20M21 2v20" className="text-cardiac-light" stroke="currentColor" />
    <path d="M5.5 12h12.5m-2.5-2.5L18 12l-2.5 2.5" className="text-light-teal" stroke="currentColor" />
  </Base>
);

/** Valve leaflet being split */
export const BasilicaIcon = (props: IconProps) => (
  <Base {...props}>
    <circle cx="12" cy="12" r="10" strokeDasharray="2.1 1.6" className="text-light-teal" stroke="currentColor" />
    <circle cx="12" cy="12" r="7" className="text-cardiac-light" stroke="currentColor" />
    <path d="M12 12l-6.06 3.5M12 12l6.06 3.5" className="text-cardiac-light" stroke="currentColor" />
    <path d="M12 12.5l-1.4-3.2h2.8L12 5" className="text-light-teal" stroke="currentColor" />
  </Base>
);

/** Septal laceration that opens the outflow tract */
export const SesameIcon = (props: IconProps) => (
  <Base {...props}>
    <rect x="6" y="2.5" width="6" height="16" rx="3" className="text-cardiac-light" fill="currentColor" fillOpacity={0.28} stroke="currentColor" />
    <path d="M9 4v12.5c0 2.6 3.6 3.8 6.4 2" className="text-light-teal" stroke="currentColor" />
    <path d="M18.5 15V4.5m-2.4 2.4 2.4-2.4 2.4 2.4" className="text-light-teal" stroke="currentColor" />
  </Base>
);

/** Balloon opening the aortic valve */
export const BavIcon = (props: IconProps) => (
  <Base {...props}>
    <path d="M5 2v20M19 2v20" className="text-cardiac-light" stroke="currentColor" />
    <path d="M5 14l3.2-4M19 14l-3.2-4" className="text-cardiac-light" stroke="currentColor" />
    <ellipse cx="12" cy="12" rx="3.4" ry="6.5" className="text-light-teal" stroke="currentColor" />
    <path d="M12 2v20" className="text-light-teal" stroke="currentColor" />
  </Base>
);

/** Clip joining two mitral leaflets */
export const TeerIcon = (props: IconProps) => (
  <Base {...props}>
    <path d="M2 9q6 0 9.2 4.5M22 9q-6 0-9.2 4.5" className="text-cardiac-light" stroke="currentColor" />
    <path d="M12 2v8.5" className="text-light-teal" stroke="currentColor" />
    <path d="M9.6 11.2 12 18.5l2.4-7.3" className="text-light-teal" stroke="currentColor" />
    <circle cx="12" cy="10.6" r="1.1" className="text-light-teal" fill="currentColor" stroke="none" />
  </Base>
);

/** Three-leaflet tricuspid valve */
export const TricuspidIcon = (props: IconProps) => (
  <Base {...props}>
    <circle cx="12" cy="12" r="9.5" className="text-cardiac-light" stroke="currentColor" />
    <path d="M12 12q-1.5-3.8 0-8.5M12 12q-2.6 3.7-7.4 4.3M12 12q4.2 0 7.4 4.3" className="text-cardiac-light" stroke="currentColor" />
    <circle cx="12" cy="12" r="2.2" className="text-light-teal" fill="currentColor" stroke="none" />
  </Base>
);

/** Double-disc septal occluder */
export const AsdPfoIcon = (props: IconProps) => (
  <Base {...props}>
    <path d="M12 2v7.4M12 14.6V22" className="text-cardiac-light" stroke="currentColor" />
    <ellipse cx="9" cy="12" rx="1.7" ry="6" className="text-light-teal" fill="currentColor" fillOpacity={0.28} stroke="currentColor" />
    <ellipse cx="15" cy="12" rx="1.7" ry="6" className="text-light-teal" fill="currentColor" fillOpacity={0.28} stroke="currentColor" />
    <path d="M10.7 12h2.6M2 12h5.3" className="text-light-teal" stroke="currentColor" />
  </Base>
);

/** Plug closing the left atrial appendage */
export const LaaoIcon = (props: IconProps) => (
  <Base {...props}>
    <path d="M3 2v20" className="text-cardiac-light" stroke="currentColor" />
    <path d="M3 7.5h7c6 0 10.5 2 10.5 4.5S16 16.5 10 16.5H3" className="text-cardiac-light" stroke="currentColor" />
    <path d="M6 7.8v8.4" className="text-light-teal" stroke="currentColor" />
    <path d="M6 7.8c3.2 0 5.5 1.9 5.5 4.2S9.2 16.2 6 16.2" className="text-light-teal" fill="currentColor" fillOpacity={0.28} stroke="currentColor" />
    <path d="M6 12h5.5" className="text-light-teal" stroke="currentColor" />
  </Base>
);

/** Alcohol injected into a septal branch */
export const AlcoholAblationIcon = (props: IconProps) => (
  <Base {...props}>
    <path d="M2 5q10 2.4 20 0" className="text-cardiac-light" stroke="currentColor" />
    <path d="M8.5 5.8q.6 5 3.8 8" className="text-cardiac-light" stroke="currentColor" />
    <path d="M15 12.5c0 0-2.6 3-2.6 4.8a2.6 2.6 0 0 0 5.2 0c0-1.8-2.6-4.8-2.6-4.8z" className="text-light-teal" fill="currentColor" fillOpacity={0.28} stroke="currentColor" />
  </Base>
);

/** Balloon pump in the aorta */
export const IabpIcon = (props: IconProps) => (
  <Base {...props}>
    <path d="M3.5 22V9a6.5 6.5 0 0 1 13 0v13M8.5 22V9a1.5 1.5 0 0 1 3 0v13" className="text-cardiac-light" stroke="currentColor" />
    <ellipse cx="14" cy="14.5" rx="1.1" ry="5" className="text-light-teal" fill="currentColor" fillOpacity={0.28} stroke="currentColor" />
    <path d="M14 19.5V23" className="text-light-teal" stroke="currentColor" />
  </Base>
);

/** Micro-axial pump across the heart valve */
export const ImpellaIcon = (props: IconProps) => (
  <Base {...props}>
    <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" className="text-cardiac-light" stroke="currentColor" />
    <path d="M22 1.5l-9.4 10.6" className="text-light-teal" stroke="currentColor" />
    <rect x="13.2" y="6.6" width="2.4" height="4.4" rx="1.2" transform="rotate(41.6 14.4 8.8)" className="text-light-teal" fill="currentColor" fillOpacity={0.28} stroke="currentColor" />
    <circle cx="11.3" cy="13.6" r="1.6" className="text-light-teal" stroke="currentColor" />
  </Base>
);

/** Pump and oxygenator circuit */
export const EcmoIcon = (props: IconProps) => (
  <Base {...props}>
    <rect x="14" y="7.5" width="6.5" height="9" rx="1.2" className="text-light-teal" stroke="currentColor" />
    <path d="M14 10.5h6.5M14 13.5h6.5" className="text-light-teal" stroke="currentColor" />
    <circle cx="6" cy="12" r="3" className="text-light-teal" stroke="currentColor" />
    <path d="M6 9.6v4.8M3.9 13.2l4.2-2.4" className="text-light-teal" stroke="currentColor" />
    <path d="M6 9V4.5h11.2v3" className="text-cardiac-light" stroke="currentColor" />
    <path d="M6 15v4.5h11.2v-3" className="text-workshop-blue-light" stroke="currentColor" />
  </Base>
);

/** Needle draining the pericardial sac */
export const PericardiocentesisIcon = (props: IconProps) => (
  <Base {...props}>
    <circle cx="13" cy="11" r="9" strokeDasharray="2 1.8" className="text-cardiac-light" stroke="currentColor" />
    <path d="M17 12.4c1-1 2-2.1 2-3.6a3.6 3.6 0 0 0-3.6-3.6c-1.1 0-1.9.3-2.9 1.3-1-1-1.8-1.3-2.9-1.3A3.6 3.6 0 0 0 6 8.8c0 1.5 1 2.6 2 3.6l4.5 4.5z" className="text-cardiac-light" stroke="currentColor" />
    <path d="M1.5 22.5l6-6" className="text-light-teal" stroke="currentColor" />
    <path d="M2 18.5l3.5 3.5" className="text-light-teal" stroke="currentColor" />
    <path d="M7.5 16.5l2.2-2.2" className="text-light-teal" stroke="currentColor" />
  </Base>
);

/** Biopsy forceps at the heart wall */
export const BiopsyIcon = (props: IconProps) => (
  <Base {...props}>
    <path d="M16 2c3 3 4.5 7 4.5 11S19 20 16 22" className="text-cardiac-light" stroke="currentColor" />
    <path d="M13 3.5c2.4 2.6 3.5 5.8 3.5 9.5" className="text-cardiac-light" stroke="currentColor" />
    <path d="M2 21l9.5-9.5" className="text-light-teal" stroke="currentColor" />
    <path d="M11.5 11.5l2.8-.6M11.5 11.5l.6-2.8" className="text-light-teal" stroke="currentColor" />
    <circle cx="15.4" cy="13.4" r="1.1" className="text-cardiac-light" fill="currentColor" stroke="none" />
  </Base>
);

/** Balloon in a leg artery */
export const PeripheralIcon = (props: IconProps) => (
  <Base {...props}>
    <path d="M9 2c1 4 1 7 .5 10S8 18.5 9.5 22" className="text-cardiac-light" stroke="currentColor" />
    <path d="M9.8 8.5c2.6 1.2 4.4 3.6 5.4 7" className="text-cardiac-light" stroke="currentColor" />
    <path d="M15.2 15.5c.4 2 .4 4.3 0 6.5" className="text-cardiac-light" stroke="currentColor" />
    <ellipse cx="9.6" cy="15.4" rx="1.7" ry="3.6" className="text-light-teal" fill="currentColor" fillOpacity={0.28} stroke="currentColor" />
    <path d="M9.6 10.8v9.2" className="text-light-teal" stroke="currentColor" />
  </Base>
);

/** Stent and embolic filter in the carotid artery */
export const CarotidIcon = (props: IconProps) => (
  <Base {...props}>
    <path d="M12 22v-8.5M12 13.5 8.2 2M12 13.5 15.8 2" className="text-cardiac-light" stroke="currentColor" />
    <rect x="-1.5" y="-3.6" width="3" height="7.2" rx="0.6" transform="translate(11.2 12.6) rotate(-18)" className="text-light-teal" stroke="currentColor" />
    <path d="M9.6 11.2l2.9.9M9.1 13l2.9.9" className="text-light-teal" stroke="currentColor" />
    <path d="M7.2 6.5l1.1 1.7 1.5-1.3" className="text-light-teal" stroke="currentColor" />
  </Base>
);

/** Stent in the renal artery */
export const RenalIcon = (props: IconProps) => (
  <Base {...props}>
    <path d="M15 4c3.6 0 6 3.4 6 8s-2.4 8-6 8c-2 0-3.2-1.4-3.2-3.2 0-1.5 1-2.4 1-4.8s-1-3.3-1-4.8C11.8 5.4 13 4 15 4z" className="text-cardiac-light" stroke="currentColor" />
    <path d="M2 2v20M5 2v20" className="text-cardiac-light" stroke="currentColor" />
    <path d="M5 12h7" className="text-cardiac-light" stroke="currentColor" />
    <path d="M6.2 10.6l1 2.8 1-2.8 1 2.8 1-2.8" className="text-light-teal" stroke="currentColor" />
  </Base>
);

/** Icons in the same order as each category's `items` list in the translations. */
export const procedureIcons = {
  diagnostic: [CoronaryAngiographyIcon, HeartCathIcon, FfrIcon, IvusIcon, OctIcon],
  coronary: [DesIcon, CtoIcon, LeftMainIcon, BifurcationIcon, RotablatorIcon, IvlIcon, BalloonIcon, DcbIcon, ThrombectomyIcon],
  structural: [TavrIcon, TranscavalIcon, BasilicaIcon, SesameIcon, BavIcon, TeerIcon, TricuspidIcon, AsdPfoIcon, LaaoIcon, AlcoholAblationIcon],
  hemodynamic: [IabpIcon, ImpellaIcon, EcmoIcon, PericardiocentesisIcon, BiopsyIcon],
  peripheral: [PeripheralIcon, CarotidIcon, RenalIcon],
} as const;
