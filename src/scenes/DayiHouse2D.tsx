import React from "react";
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame } from "remotion";

export type CharacterId = "mehmet" | "erdem" | "yenge" | "dayi";

const CHARACTER_FILES: Record<CharacterId, string> = {
  mehmet: "characters/mehmet.jpg",
  erdem: "characters/erdem.jpg",
  yenge: "characters/yenge.jpg",
  dayi: "characters/dayi.jpg",
};

const CHARACTER_LABELS: Record<CharacterId, string> = {
  mehmet: "MEHMET",
  erdem: "ERDEM",
  yenge: "YENGE",
  dayi: "DAYI",
};

export const DayiHouse2D: React.FC<{
  episode: number;
  beatTitle: string;
  beatIndex: number;
  activeCharacter?: CharacterId;
}> = ({ episode, beatTitle, beatIndex, activeCharacter = "mehmet" }) => {
  const frame = useCurrentFrame();
  const sway = interpolate(Math.sin(frame / 28), [-1, 1], [-8, 8]);
  const lanternGlow = interpolate(Math.sin(frame / 14), [-1, 1], [0.32, 0.62]);
  const kenBurnsScale = interpolate(frame % 900, [0, 900], [1.02, 1.1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const panX = interpolate(Math.sin(frame / 90), [-1, 1], [-14, 14]);

  const charFile = CHARACTER_FILES[activeCharacter] ?? CHARACTER_FILES.mehmet;
  const charLabel = CHARACTER_LABELS[activeCharacter] ?? "MEHMET";

  return (
    <AbsoluteFill
      style={{
        background: "radial-gradient(circle at 50% 32%, #24161a 0%, #100c12 55%, #07080c 100%)",
        overflow: "hidden",
      }}
    >
      {/* Arka Plan: Dayı Evi Ahşap Kiriş & Loş Lamba Katmanı */}
      <svg
        width="1080"
        height="1920"
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, opacity: 0.72 }}
      >
        <rect x="0" y="0" width="1080" height="240" fill="#140f12" />
        <rect x="64" y="0" width="38" height="1920" fill="#1b1417" opacity="0.7" />
        <rect x="978" y="0" width="38" height="1920" fill="#1b1417" opacity="0.7" />

        {/* Pencere Silueti */}
        <rect
          x="120"
          y="330"
          width="220"
          height="320"
          rx="10"
          fill="#0b1120"
          stroke="#4b3832"
          strokeWidth="10"
        />
        <line x1="230" y1="330" x2="230" y2="650" stroke="#4b3832" strokeWidth="6" />
        <line x1="120" y1="490" x2="340" y2="490" stroke="#4b3832" strokeWidth="6" />

        {/* Kilitli Kapı Silueti */}
        <rect
          x="710"
          y="370"
          width="250"
          height="620"
          rx="8"
          fill="#1f1417"
          stroke="#5c3a3e"
          strokeWidth="8"
        />
        <circle cx="752" cy="690" r="12" fill="#f59e0b" />

        {/* Sıcak Amber Tavan Lambası Halesi */}
        <circle cx={540 + sway} cy="320" r="280" fill="#f59e0b" opacity={lanternGlow * 0.24} />
        <line x1="540" y1="0" x2={540 + sway} y2="290" stroke="#3f3f46" strokeWidth="4" />
        <circle cx={540 + sway} cy="304" r="16" fill="#fbbf24" />
      </svg>

      {/* Merkez Karakter Kartı (Sinematik Ken Burns & Amber Rim Light) */}
      <AbsoluteFill
        style={{
          justifyContent: "center",
          alignItems: "center",
          paddingTop: 120,
          paddingBottom: 220,
        }}
      >
        <div
          style={{
            width: 820,
            height: 1060,
            borderRadius: 28,
            overflow: "hidden",
            position: "relative",
            border: "2px solid rgba(245, 158, 11, 0.35)",
            boxShadow: "0 30px 90px rgba(0,0,0,0.85), 0 0 60px rgba(155, 28, 49, 0.28)",
          }}
        >
          <Img
            src={staticFile(charFile)}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              objectPosition: beatIndex % 2 === 0 ? "50% 18%" : "22% 24%",
              transform: `scale(${kenBurnsScale}) translateX(${panX}px)`,
            }}
          />
          {/* Koyu Alt/Üst Vinyet */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              background:
                "linear-gradient(180deg, rgba(7,8,12,0.55) 0%, rgba(7,8,12,0.05) 35%, rgba(7,8,12,0.18) 65%, rgba(7,8,12,0.88) 100%)",
            }}
          />
          {/* Karakter İsim Etiketi */}
          <div
            style={{
              position: "absolute",
              top: 24,
              left: 24,
              padding: "8px 18px",
              borderRadius: 10,
              background: "rgba(9, 10, 15, 0.78)",
              border: "1px solid rgba(245, 158, 11, 0.55)",
              color: "#fbbf24",
              fontSize: 22,
              fontWeight: 800,
              letterSpacing: 3,
            }}
          >
            {charLabel} • BÖLÜM {episode}
          </div>
        </div>
      </AbsoluteFill>

      {/* Alt Sahne Adı */}
      <div
        style={{
          position: "absolute",
          top: 265,
          left: 0,
          right: 0,
          textAlign: "center",
          color: "rgba(229, 231, 235, 0.75)",
          fontSize: 22,
          fontWeight: 700,
          letterSpacing: 3,
        }}
      >
        {beatTitle.toUpperCase()}
      </div>
    </AbsoluteFill>
  );
};
