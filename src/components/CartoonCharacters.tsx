import React from "react";

export type NarratorPose = "wave" | "idle" | "point" | "think" | "celebrate";

interface NarratorProps {
  pose?: NarratorPose;
  speaking?: boolean;
  className?: string;
}

/**
 * Consistent cartoon guide mascot ("Minh Triết") kept identical across Video 1 & Video 2.
 */
export function NarratorMascot({
  pose = "idle",
  speaking = false,
  className = "",
}: NarratorProps) {
  return (
    <svg
      viewBox="0 0 180 220"
      className={className}
      aria-label="Nhân vật dẫn chuyện"
    >
      {/* Subtle ground shadow */}
      <ellipse cx="90" cy="206" rx="44" ry="8" fill="#1e293b" opacity="0.16" />

      {/* Legs & Shoes */}
      <rect x="64" y="166" width="18" height="30" rx="8" fill="#1e3a8a" />
      <rect x="98" y="166" width="18" height="30" rx="8" fill="#1e3a8a" />
      <ellipse cx="70" cy="198" rx="14" ry="7" fill="#f97316" stroke="#c2410c" strokeWidth="2" />
      <ellipse cx="110" cy="198" rx="14" ry="7" fill="#f97316" stroke="#c2410c" strokeWidth="2" />

      {/* Torso (Crisp bright jacket & shirt) */}
      <path
        d="M52 114 C52 104 128 104 128 114 L134 166 C134 174 46 174 46 166 Z"
        fill="#2563eb"
        stroke="#1e3a8a"
        strokeWidth="2.5"
      />
      {/* Cream inner shirt */}
      <path d="M76 110 L104 110 L98 164 L82 164 Z" fill="#fffbeb" />
      {/* Gold button accent */}
      <circle cx="90" cy="134" r="3" fill="#f59e0b" />
      <circle cx="90" cy="150" r="3" fill="#f59e0b" />

      {/* Cheerful Scarf */}
      <path
        d="M56 106 Q90 124 124 106 L126 118 Q90 135 54 118 Z"
        fill="#f59e0b"
        stroke="#b45309"
        strokeWidth="2"
      />
      <path
        d="M106 116 L118 148 L106 152 L98 122 Z"
        fill="#fbbf24"
        stroke="#b45309"
        strokeWidth="2"
      />

      {/* Left Arm */}
      {pose === "wave" ? (
        <g className="anim-wave">
          <path
            d="M52 120 L26 86"
            stroke="#2563eb"
            strokeWidth="16"
            strokeLinecap="round"
          />
          <circle cx="24" cy="82" r="9.5" fill="#fde6c4" stroke="#b45309" strokeWidth="2" />
        </g>
      ) : pose === "celebrate" ? (
        <g>
          <path
            d="M52 120 L26 78"
            stroke="#2563eb"
            strokeWidth="16"
            strokeLinecap="round"
          />
          <circle cx="24" cy="74" r="9.5" fill="#fde6c4" stroke="#b45309" strokeWidth="2" />
        </g>
      ) : pose === "think" ? (
        <g>
          <path
            d="M54 122 L38 146 L52 150"
            stroke="#2563eb"
            strokeWidth="15"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
          <circle cx="54" cy="150" r="8.5" fill="#fde6c4" stroke="#b45309" strokeWidth="2" />
        </g>
      ) : (
        <g>
          <path
            d="M52 122 L36 150"
            stroke="#2563eb"
            strokeWidth="15"
            strokeLinecap="round"
          />
          <circle cx="34" cy="153" r="8.5" fill="#fde6c4" stroke="#b45309" strokeWidth="2" />
        </g>
      )}

      {/* Right Arm */}
      {pose === "point" ? (
        <g>
          <path
            d="M128 122 L160 104"
            stroke="#2563eb"
            strokeWidth="16"
            strokeLinecap="round"
          />
          <circle cx="164" cy="102" r="9.5" fill="#fde6c4" stroke="#b45309" strokeWidth="2" />
        </g>
      ) : pose === "think" ? (
        <g>
          <path
            d="M126 122 L132 104 L106 96"
            stroke="#2563eb"
            strokeWidth="15"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
          <circle cx="104" cy="95" r="8.5" fill="#fde6c4" stroke="#b45309" strokeWidth="2" />
        </g>
      ) : pose === "celebrate" ? (
        <g>
          <path
            d="M128 120 L154 78"
            stroke="#2563eb"
            strokeWidth="16"
            strokeLinecap="round"
          />
          <circle cx="156" cy="74" r="9.5" fill="#fde6c4" stroke="#b45309" strokeWidth="2" />
        </g>
      ) : (
        <g>
          <path
            d="M128 122 L144 150"
            stroke="#2563eb"
            strokeWidth="15"
            strokeLinecap="round"
          />
          <circle cx="146" cy="153" r="8.5" fill="#fde6c4" stroke="#b45309" strokeWidth="2" />
        </g>
      )}

      {/* Head */}
      <circle cx="90" cy="68" r="42" fill="#fde6c4" stroke="#c28550" strokeWidth="2.5" />

      {/* Ears */}
      <circle cx="48" cy="72" r="8" fill="#fde6c4" stroke="#c28550" strokeWidth="2" />
      <circle cx="132" cy="72" r="8" fill="#fde6c4" stroke="#c28550" strokeWidth="2" />

      {/* Cute dark-brown hair with expressive tuft */}
      <path
        d="M48 64 C46 28 74 18 96 22 C116 24 134 38 132 62 C122 44 106 38 92 40 C74 42 60 48 48 64 Z"
        fill="#3b2f2f"
      />
      <path
        d="M84 22 Q94 6 106 18 Q98 20 92 26 Z"
        fill="#3b2f2f"
      />

      {/* Rosy cheeks */}
      <ellipse cx="64" cy="80" rx="7" ry="4" fill="#fb7185" opacity="0.45" />
      <ellipse cx="116" cy="80" rx="7" ry="4" fill="#fb7185" opacity="0.45" />

      {/* Eyebrows */}
      {pose === "think" ? (
        <>
          <path d="M64 52 Q72 48 80 53" stroke="#3b2f2f" strokeWidth="3" fill="none" strokeLinecap="round" />
          <path d="M100 49 Q109 42 117 48" stroke="#3b2f2f" strokeWidth="3" fill="none" strokeLinecap="round" />
        </>
      ) : (
        <>
          <path d="M64 54 Q72 49 80 53" stroke="#3b2f2f" strokeWidth="3" fill="none" strokeLinecap="round" />
          <path d="M100 53 Q108 49 116 54" stroke="#3b2f2f" strokeWidth="3" fill="none" strokeLinecap="round" />
        </>
      )}

      {/* Eyes with blink */}
      <g className="anim-blink">
        <circle cx="72" cy="67" r="6" fill="#1e293b" />
        <circle cx="74" cy="65" r="2.2" fill="#ffffff" />
        <circle cx="108" cy="67" r="6" fill="#1e293b" />
        <circle cx="110" cy="65" r="2.2" fill="#ffffff" />
      </g>

      {/* Friendly Round Glasses */}
      <circle cx="72" cy="67" r="14" fill="none" stroke="#1e3a8a" strokeWidth="3" />
      <circle cx="108" cy="67" r="14" fill="none" stroke="#1e3a8a" strokeWidth="3" />
      <line x1="86" y1="67" x2="94" y2="67" stroke="#1e3a8a" strokeWidth="3" />
      <line x1="48" y1="65" x2="58" y2="67" stroke="#1e3a8a" strokeWidth="2.5" />
      <line x1="122" y1="67" x2="132" y2="65" stroke="#1e3a8a" strokeWidth="2.5" />

      {/* Mouth with subtle lip sync when speaking */}
      {speaking ? (
        <ellipse cx="90" cy="87" rx="9" ry="7.5" fill="#9f1239">
          <animate
            attributeName="ry"
            values="3.5;8.5;4;7.5;3.5"
            dur="0.45s"
            repeatCount="indefinite"
          />
        </ellipse>
      ) : pose === "think" ? (
        <path d="M84 89 Q90 86 96 89" stroke="#7c2d12" strokeWidth="3" fill="none" strokeLinecap="round" />
      ) : (
        <path
          d="M78 84 Q90 96 102 84"
          stroke="#7c2d12"
          strokeWidth="3.2"
          fill="none"
          strokeLinecap="round"
        />
      )}
    </svg>
  );
}

interface RedCarProps {
  moving?: boolean;
  className?: string;
}

/**
 * Cheerful smiling red cartoon car ("Bé Đỏ") with rotating wheels, expressive windshield eyes, and exhaust puffs.
 */
export function RedCartoonCar({ moving = false, className = "" }: RedCarProps) {
  return (
    <svg viewBox="0 0 260 150" className={className} aria-label="Ô tô hoạt hình màu đỏ">
      {/* Ground shadow */}
      <ellipse cx="132" cy="134" rx="100" ry="11" fill="#0f172a" opacity="0.22" />

      {/* Cute exhaust puffs when moving */}
      {moving && (
        <g>
          <circle cx="28" cy="108" r="9" fill="#e2e8f0" className="anim-puff" />
          <circle
            cx="22"
            cy="112"
            r="6"
            fill="#f1f5f9"
            className="anim-puff"
            style={{ animationDelay: "0.42s" }}
          />
        </g>
      )}

      <g className={moving ? "anim-car-bounce" : ""}>
        {/* Exhaust pipe */}
        <rect x="28" y="102" width="20" height="8" rx="3" fill="#64748b" />

        {/* Car upper cabin */}
        <path
          d="M66 64 C78 30 108 20 148 22 C176 23 196 42 208 64 Z"
          fill="#ef4444"
          stroke="#991b1b"
          strokeWidth="3"
          strokeLinejoin="round"
        />
        {/* Roof highlight */}
        <path
          d="M92 31 C116 25 148 26 168 33"
          stroke="#fca5a5"
          strokeWidth="4"
          strokeLinecap="round"
          fill="none"
          opacity="0.7"
        />

        {/* Side window */}
        <path
          d="M84 62 C92 40 108 32 132 32 L132 62 Z"
          fill="#bae6fd"
          stroke="#991b1b"
          strokeWidth="2.5"
        />
        {/* Front windshield with expressive cartoon eyes! */}
        <path
          d="M140 32 C164 33 184 44 196 62 L140 62 Z"
          fill="#e0f2fe"
          stroke="#991b1b"
          strokeWidth="2.5"
        />
        <g className="anim-blink">
          <ellipse cx="158" cy="49" rx="7.5" ry="9" fill="#ffffff" stroke="#1e293b" strokeWidth="1.8" />
          <circle cx="160.5" cy="50" r="4.2" fill="#1e293b" />
          <circle cx="162" cy="48" r="1.6" fill="#ffffff" />

          <ellipse cx="177" cy="49" rx="7.5" ry="9" fill="#ffffff" stroke="#1e293b" strokeWidth="1.8" />
          <circle cx="179.5" cy="50" r="4.2" fill="#1e293b" />
          <circle cx="181" cy="48" r="1.6" fill="#ffffff" />
        </g>

        {/* Main car body */}
        <path
          d="M36 74 C36 65 46 61 60 61 L208 61 C228 61 240 74 240 94 L240 104 C240 112 232 116 222 116 L46 116 C38 116 32 110 32 102 Z"
          fill="#dc2626"
          stroke="#991b1b"
          strokeWidth="3"
        />
        {/* Bright glossy body stripe */}
        <path
          d="M44 76 L218 76"
          stroke="#f87171"
          strokeWidth="6"
          strokeLinecap="round"
          opacity="0.7"
        />
        {/* Cheerful orange racing stripe */}
        <rect x="46" y="88" width="166" height="8" rx="4" fill="#fbbf24" opacity="0.9" />

        {/* Door handle */}
        <rect x="108" y="82" width="14" height="4.5" rx="2" fill="#fef3c7" />

        {/* Happy smiling bumper grille */}
        <path
          d="M196 98 Q216 112 234 98"
          stroke="#ffffff"
          strokeWidth="4"
          fill="none"
          strokeLinecap="round"
        />
        {/* Rosy bumper cheek */}
        <ellipse cx="192" cy="95" rx="5.5" ry="3.2" fill="#fda4af" opacity="0.7" />

        {/* Headlight */}
        <ellipse cx="235" cy="82" rx="6.5" ry="8" fill="#fef08a" stroke="#ca8a04" strokeWidth="2" />
        {/* Taillight */}
        <rect x="33" y="75" width="8" height="14" rx="3" fill="#fca5a5" stroke="#991b1b" strokeWidth="1.5" />

        {/* Rear Wheel */}
        <g className={moving ? "anim-wheel" : ""}>
          <circle cx="82" cy="116" r="21" fill="#1e293b" stroke="#0f172a" strokeWidth="2.5" />
          <circle cx="82" cy="116" r="11.5" fill="#e2e8f0" stroke="#64748b" strokeWidth="2" />
          <circle cx="82" cy="116" r="4" fill="#dc2626" />
          <line x1="82" y1="104.5" x2="82" y2="127.5" stroke="#94a3b8" strokeWidth="2.5" />
          <line x1="70.5" y1="116" x2="93.5" y2="116" stroke="#94a3b8" strokeWidth="2.5" />
        </g>

        {/* Front Wheel */}
        <g className={moving ? "anim-wheel" : ""}>
          <circle cx="192" cy="116" r="21" fill="#1e293b" stroke="#0f172a" strokeWidth="2.5" />
          <circle cx="192" cy="116" r="11.5" fill="#e2e8f0" stroke="#64748b" strokeWidth="2" />
          <circle cx="192" cy="116" r="4" fill="#dc2626" />
          <line x1="192" y1="104.5" x2="192" y2="127.5" stroke="#94a3b8" strokeWidth="2.5" />
          <line x1="180.5" y1="116" x2="203.5" y2="116" stroke="#94a3b8" strokeWidth="2.5" />
        </g>
      </g>
    </svg>
  );
}

interface WorkerProps {
  x: number;
  y: number;
  scale?: number;
  working?: boolean;
  curious?: boolean;
  celebrate?: boolean;
  delay?: number;
}

/**
 * Uniform cartoon construction worker SVG node for placement inside the construction site SVG canvas.
 * Guaranteed identical uniform: bright yellow hard hat, orange shirt, blue denim overalls.
 */
export function WorkerSvg({
  x,
  y,
  scale = 1,
  working = false,
  curious = false,
  celebrate = false,
  delay = 0,
}: WorkerProps) {
  return (
    <g
      transform={`translate(${x}, ${y}) scale(${scale})`}
      style={{ transition: "transform 480ms cubic-bezier(0.16, 1, 0.3, 1), opacity 380ms ease" }}
    >
      {/* Ground shadow */}
      <ellipse cx="0" cy="48" rx="18" ry="4.5" fill="#0f172a" opacity="0.18" />

      {/* Boots */}
      <rect x="-12" y="34" width="10" height="12" rx="4" fill="#78350f" />
      <rect x="2" y="34" width="10" height="12" rx="4" fill="#78350f" />

      {/* Orange shirt + blue overalls */}
      <rect x="-14" y="6" width="28" height="22" rx="7" fill="#f97316" stroke="#c2410c" strokeWidth="1.6" />
      <path d="M-12 16 L12 16 L13 38 L-13 38 Z" fill="#2563eb" stroke="#1e3a8a" strokeWidth="1.6" />
      {/* Overall straps */}
      <rect x="-10" y="6" width="5" height="12" fill="#2563eb" />
      <rect x="5" y="6" width="5" height="12" fill="#2563eb" />
      <circle cx="-7.5" cy="17" r="2" fill="#fbbf24" />
      <circle cx="7.5" cy="17" r="2" fill="#fbbf24" />

      {/* Left arm */}
      {celebrate ? (
        <path d="M-12 12 L-24 -6" stroke="#f97316" strokeWidth="7" strokeLinecap="round" />
      ) : (
        <path d="M-12 12 L-20 26" stroke="#f97316" strokeWidth="7" strokeLinecap="round" />
      )}
      <circle cx={celebrate ? -25 : -21} cy={celebrate ? -8 : 27} r="4.2" fill="#fde6c4" stroke="#b45309" strokeWidth="1.2" />

      {/* Right arm with animated trowel when working */}
      {working ? (
        <g className="anim-trowel" style={{ animationDelay: `${delay}s` }}>
          <path d="M12 12 L24 6" stroke="#f97316" strokeWidth="7" strokeLinecap="round" />
          <circle cx="25" cy="5" r="4.2" fill="#fde6c4" stroke="#b45309" strokeWidth="1.2" />
          {/* Trowel */}
          <line x1="25" y1="5" x2="31" y2="-1" stroke="#92400e" strokeWidth="2.4" strokeLinecap="round" />
          <polygon points="29,-2 40,-6 34,4" fill="#cbd5e1" stroke="#475569" strokeWidth="1.2" />
        </g>
      ) : celebrate ? (
        <g>
          <path d="M12 12 L24 -6" stroke="#f97316" strokeWidth="7" strokeLinecap="round" />
          <circle cx="25" cy="-8" r="4.2" fill="#fde6c4" stroke="#b45309" strokeWidth="1.2" />
        </g>
      ) : (
        <g>
          <path d="M12 12 L20 26" stroke="#f97316" strokeWidth="7" strokeLinecap="round" />
          <circle cx="21" cy="27" r="4.2" fill="#fde6c4" stroke="#b45309" strokeWidth="1.2" />
        </g>
      )}

      {/* Head */}
      <circle cx="0" cy="-10" r="16" fill="#fde6c4" stroke="#c28550" strokeWidth="1.6" />

      {/* Yellow hard hat */}
      <path
        d="M-18 -14 C-18 -30 18 -30 18 -14 Z"
        fill="#facc15"
        stroke="#a16207"
        strokeWidth="1.8"
      />
      <rect x="-21" y="-16" width="42" height="5" rx="2.5" fill="#eab308" stroke="#a16207" strokeWidth="1.5" />
      <rect x="-4" y="-26" width="8" height="10" rx="3" fill="#fef08a" opacity="0.8" />

      {/* Eyes */}
      <circle cx="-5.5" cy="-8" r="2.2" fill="#1e293b" />
      <circle cx="5.5" cy="-8" r="2.2" fill="#1e293b" />

      {/* Rosy cheeks */}
      <circle cx="-9.5" cy="-4" r="2.4" fill="#fb7185" opacity="0.4" />
      <circle cx="9.5" cy="-4" r="2.4" fill="#fb7185" opacity="0.4" />

      {/* Expression */}
      {curious ? (
        <ellipse cx="0" cy="-1.5" rx="2.6" ry="3.2" fill="#7c2d12" />
      ) : (
        <path d="M-5.5 -3 Q0 3 5.5 -3" stroke="#7c2d12" strokeWidth="2" fill="none" strokeLinecap="round" />
      )}
    </g>
  );
}
