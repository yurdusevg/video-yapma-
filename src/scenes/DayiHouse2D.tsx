import React from "react";
import { AbsoluteFill, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";

export type CharacterId = "mehmet" | "erdem" | "yenge" | "dayi";

const CHARACTER_ACCENTS: Record<CharacterId, { label: string; color: string }> = {
  mehmet: { label: "MEHMET", color: "#e11d48" },
  erdem: { label: "ERDEM", color: "#f59e0b" },
  yenge: { label: "YENGE", color: "#a855f7" },
  dayi: { label: "DAYI", color: "#d97706" },
};

const DUST_MOTES = Array.from({ length: 18 }, (_, i) => ({
  id: i,
  x: (i * 173 + 60) % 1020,
  baseY: (i * 251 + 120) % 1700,
  size: 3 + (i % 4) * 2,
  speed: 0.4 + (i % 5) * 0.18,
  phase: i * 1.1,
}));

export const DayiHouse2D: React.FC<{
  episode: number;
  beatTitle: string;
  beatIndex: number;
  activeCharacter?: CharacterId;
  isSpeaking?: boolean;
}> = ({
  episode,
  beatTitle,
  beatIndex,
  activeCharacter = "mehmet",
  isSpeaking = false,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const meta = CHARACTER_ACCENTS[activeCharacter] ?? CHARACTER_ACCENTS.mehmet;

  const localBeatFrame = frame % 900;
  const enter = spring({
    frame: localBeatFrame,
    fps,
    config: { damping: 16, stiffness: 85 },
  });

  // Nefes alma & konuşma canlılığı
  const breatheY = Math.sin(frame / 16) * 5;
  const speakBounce = isSpeaking ? Math.abs(Math.sin(frame / 3.2)) * 7 : 0;
  const sway = interpolate(Math.sin(frame / 28), [-1, 1], [-10, 10]);
  const lanternGlow = interpolate(Math.sin(frame / 11), [-1, 1], [0.38, 0.72]);
  const beamAngle = interpolate(Math.sin(frame / 42), [-1, 1], [-12, 12]);

  // Tavan gıcırtısı / gerilim anında kamera titremesi
  const isTension = frame >= 2800 && frame <= 2950;
  const shakeX = isTension ? Math.sin(frame * 2.7) * 5 : 0;
  const shakeY = isTension ? Math.cos(frame * 3.1) * 4 : 0;

  // Sahne pozu seçimi: yakın plan portre vs tam boy yürüyüş/duruş
  const isCloseUp = beatIndex % 2 === 1 && isSpeaking;
  const poseFile = isCloseUp
    ? `characters/cutouts/${activeCharacter}/portrait.png`
    : beatIndex % 2 === 0
    ? `characters/cutouts/${activeCharacter}/walk.png`
    : `characters/cutouts/${activeCharacter}/front.png`;

  // İkinci karakter (arka planda hafif gölgede eşlik eden kardeş figürü)
  const companion: CharacterId = activeCharacter === "erdem" ? "mehmet" : "erdem";
  const showCompanion = !isCloseUp && (activeCharacter === "mehmet" || activeCharacter === "erdem");

  return (
    <AbsoluteFill
      style={{
        background: "linear-gradient(180deg, #120d12 0%, #1c1418 52%, #08090e 100%)",
        overflow: "hidden",
        transform: `translate(${shakeX}px, ${shakeY}px)`,
      }}
    >
      {/* Dayı Evi 2D Mekan Arka Planı */}
      <svg
        width="1080"
        height="1920"
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0 }}
      >
        <defs>
          <linearGradient id="beamGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#fbbf24" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#fbbf24" stopOpacity="0" />
          </linearGradient>
          <radialGradient id="floorGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#fbbf24" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#08090e" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Tavan ve Ahşap Kirişler */}
        <rect x="0" y="0" width="1080" height="230" fill="#140f12" />
        <rect x="44" y="0" width="42" height="1920" fill="#1a1316" />
        <rect x="994" y="0" width="42" height="1920" fill="#1a1316" />

        {/* Pencere ve Gece Işığı */}
        <rect
          x="115"
          y="330"
          width="225"
          height="325"
          rx="10"
          fill="#0b1326"
          stroke="#4b3832"
          strokeWidth="12"
        />
        <line x1="227" y1="330" x2="227" y2="655" stroke="#4b3832" strokeWidth="7" />
        <line x1="115" y1="492" x2="340" y2="492" stroke="#4b3832" strokeWidth="7" />

        {/* Kilitli Koridor Kapısı */}
        <rect
          x="720"
          y="365"
          width="245"
          height="660"
          rx="8"
          fill="#221518"
          stroke="#5c3a3e"
          strokeWidth="9"
        />
        <circle cx="762" cy="695" r="13" fill="#f59e0b" />

        {/* Ahşap Zemin */}
        <rect x="0" y="1025" width="1080" height="895" fill="#0d0b10" />
        <line x1="0" y1="1025" x2="1080" y2="1025" stroke="#2c2125" strokeWidth="4" />
        <ellipse cx="540" cy="1490" rx="440" ry="110" fill="url(#floorGlow)" />

        {/* Sallanan Lamba Işık Hüzmesi */}
        <g transform={`rotate(${beamAngle}, ${540 + sway}, 290)`}>
          <polygon
            points={`${520 + sway},295 ${560 + sway},295 ${950 + sway},1720 ${130 + sway},1720`}
            fill="url(#beamGrad)"
            opacity={lanternGlow}
          />
        </g>
        <circle cx={540 + sway} cy="300" r="240" fill="#f59e0b" opacity={lanternGlow * 0.24} />
        <line x1="540" y1="0" x2={540 + sway} y2="285" stroke="#3f3f46" strokeWidth="4" />
        <circle cx={540 + sway} cy="298" r="16" fill="#fde047" />
      </svg>

      {/* Eşlik Eden İkinci Karakter (Arka Plan Sol/Sağ - Şeffaf PNG) */}
      {showCompanion ? (
        <div
          style={{
            position: "absolute",
            bottom: 360,
            right: 85,
            width: 390,
            height: 980,
            display: "flex",
            justifyContent: "center",
            alignItems: "flex-end",
            opacity: 0.72,
            filter: "brightness(0.72) contrast(1.06)",
            transform: `translateY(${Math.sin((frame + 18) / 17) * 4}px)`,
          }}
        >
          <Img
            src={staticFile(`characters/cutouts/${companion}/front.png`)}
            style={{
              maxWidth: "100%",
              maxHeight: "100%",
              objectFit: "contain",
              filter: "drop-shadow(0 22px 26px rgba(0,0,0,0.85))",
            }}
          />
        </div>
      ) : null}

      {/* Ana Karakter (Şeffaf PNG — Doğrudan Sahne İçinde) */}
      <AbsoluteFill
        style={{
          justifyContent: "flex-end",
          alignItems: showCompanion ? "flex-start" : "center",
          paddingLeft: showCompanion ? 95 : 0,
          paddingBottom: isCloseUp ? 370 : 320,
          pointerEvents: "none",
        }}
      >
        <div
          style={{
            width: isCloseUp ? 640 : 520,
            height: isCloseUp ? 840 : 1140,
            display: "flex",
            justifyContent: "center",
            alignItems: "flex-end",
            opacity: interpolate(enter, [0, 1], [0.25, 1]),
            transform: `translateY(${interpolate(enter, [0, 1], [40, 0]) + breatheY - speakBounce}px) scale(${
              isSpeaking ? 1.02 : 1
            })`,
          }}
        >
          <Img
            src={staticFile(poseFile)}
            style={{
              maxWidth: "100%",
              maxHeight: "100%",
              objectFit: "contain",
              filter: `drop-shadow(0 28px 34px rgba(0,0,0,0.9)) drop-shadow(0 0 22px ${meta.color}44)`,
            }}
          />
        </div>
      </AbsoluteFill>

      {/* Uçuşan Toz Zerreleri */}
      <AbsoluteFill style={{ pointerEvents: "none" }}>
        {DUST_MOTES.map((mote) => {
          const y = (mote.baseY - frame * mote.speed * 2.2 + 1920 * 10) % 1920;
          const x = mote.x + Math.sin(frame / 30 + mote.phase) * 24;
          const opacity = 0.25 + 0.45 * Math.abs(Math.sin(frame / 22 + mote.phase));
          return (
            <div
              key={mote.id}
              style={{
                position: "absolute",
                left: x,
                top: y,
                width: mote.size,
                height: mote.size,
                borderRadius: "50%",
                background: "#fbbf24",
                opacity,
                boxShadow: "0 0 10px rgba(251, 191, 36, 0.8)",
              }}
            />
          );
        })}
      </AbsoluteFill>

      {/* Sahne Alt Bilgi Şeridi */}
      <div
        style={{
          position: "absolute",
          top: 255,
          left: 0,
          right: 0,
          textAlign: "center",
          color: "rgba(229, 231, 235, 0.78)",
          fontSize: 22,
          fontWeight: 700,
          letterSpacing: 3,
          textShadow: "0 2px 10px rgba(0,0,0,0.9)",
        }}
      >
        {beatTitle.toUpperCase()} • BÖLÜM {episode}
      </div>
    </AbsoluteFill>
  );
};
