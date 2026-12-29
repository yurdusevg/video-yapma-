import React from "react";
import { AbsoluteFill, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";

export type CharacterId = "mehmet" | "erdem" | "yenge" | "dayi";

type CharacterFraming = {
  file: string;
  label: string;
  accentColor: string;
  /** Model sayfasındaki portre/figür odak noktası (etiketleri kadraj dışında bırakır) */
  portraitPos: string;
  fullBodyPos: string;
  portraitScale: number;
  bodyScale: number;
};

const CHARACTERS: Record<CharacterId, CharacterFraming> = {
  mehmet: {
    file: "characters/mehmet.jpg",
    label: "MEHMET",
    accentColor: "#e11d48",
    portraitPos: "82% 16%",
    fullBodyPos: "18% 42%",
    portraitScale: 2.15,
    bodyScale: 1.55,
  },
  erdem: {
    file: "characters/erdem.jpg",
    label: "ERDEM",
    accentColor: "#f59e0b",
    portraitPos: "82% 16%",
    fullBodyPos: "18% 42%",
    portraitScale: 2.15,
    bodyScale: 1.55,
  },
  yenge: {
    file: "characters/yenge.jpg",
    label: "YENGE",
    accentColor: "#a855f7",
    portraitPos: "82% 18%",
    fullBodyPos: "18% 44%",
    portraitScale: 2.15,
    bodyScale: 1.55,
  },
  dayi: {
    file: "characters/dayi.jpg",
    label: "DAYI",
    accentColor: "#d97706",
    portraitPos: "82% 18%",
    fullBodyPos: "18% 44%",
    portraitScale: 2.15,
    bodyScale: 1.55,
  },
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

  const char = CHARACTERS[activeCharacter] ?? CHARACTERS.mehmet;

  // Sahne/karakter giriş yay animasyonu
  const localBeatFrame = frame % 900;
  const enter = spring({
    frame: localBeatFrame,
    fps,
    config: { damping: 16, stiffness: 90 },
  });

  // Nefes alma & konuşma canlılığı
  const breatheY = Math.sin(frame / 16) * 6;
  const breatheScale = 1 + Math.sin(frame / 16) * 0.012;
  const headTilt = Math.sin(frame / 34) * 1.4;
  const speakBounce = isSpeaking ? Math.abs(Math.sin(frame / 3.2)) * 5 : 0;
  const speakScale = isSpeaking ? 1 + Math.abs(Math.sin(frame / 3.2)) * 0.018 : 1;

  // El feneri / gaz lambası salınımı ve ışık hüzmesi
  const sway = interpolate(Math.sin(frame / 28), [-1, 1], [-10, 10]);
  const lanternGlow = interpolate(Math.sin(frame / 11), [-1, 1], [0.35, 0.7]);
  const beamAngle = interpolate(Math.sin(frame / 42), [-1, 1], [-12, 12]);

  // Kamera hafif nefes/pan hareketi
  const camX = interpolate(Math.sin(frame / 65), [-1, 1], [-16, 16]);
  const useCloseUp = beatIndex % 2 === 1 || isSpeaking;
  const targetPos = useCloseUp ? char.portraitPos : char.fullBodyPos;
  const baseScale = useCloseUp ? char.portraitScale : char.bodyScale;

  // Tavan gıcırtısı / gerilim anında hafif kamera titremesi (kare 2800-2900 civarı)
  const isTension = frame >= 2800 && frame <= 2950;
  const shakeX = isTension ? Math.sin(frame * 2.7) * 5 : 0;
  const shakeY = isTension ? Math.cos(frame * 3.1) * 4 : 0;

  return (
    <AbsoluteFill
      style={{
        background: "radial-gradient(circle at 50% 34%, #26161b 0%, #100c13 55%, #06070a 100%)",
        overflow: "hidden",
        transform: `translate(${shakeX}px, ${shakeY}px)`,
      }}
    >
      {/* Arka Plan: Dayı Evi Ahşap Kiriş, Pencere & Sallanan Lamba */}
      <svg
        width="1080"
        height="1920"
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, opacity: 0.78 }}
      >
        <defs>
          <linearGradient id="beamGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#fbbf24" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#fbbf24" stopOpacity="0" />
          </linearGradient>
        </defs>

        <rect x="0" y="0" width="1080" height="230" fill="#140f12" />
        <rect x="56" y="0" width="38" height="1920" fill="#1b1417" opacity="0.72" />
        <rect x="986" y="0" width="38" height="1920" fill="#1b1417" opacity="0.72" />

        {/* Pencere Silueti */}
        <rect
          x="110"
          y="320"
          width="210"
          height="300"
          rx="10"
          fill="#0b1120"
          stroke="#4b3832"
          strokeWidth="10"
        />
        <line x1="215" y1="320" x2="215" y2="620" stroke="#4b3832" strokeWidth="6" />
        <line x1="110" y1="470" x2="320" y2="470" stroke="#4b3832" strokeWidth="6" />

        {/* Kilitli Kapı Silueti */}
        <rect
          x="730"
          y="360"
          width="240"
          height="600"
          rx="8"
          fill="#1f1417"
          stroke="#5c3a3e"
          strokeWidth="8"
        />
        <circle cx="770" cy="670" r="12" fill="#f59e0b" />

        {/* Sallanan Lamba Işık Hüzmesi */}
        <g transform={`rotate(${beamAngle}, ${540 + sway}, 290)`}>
          <polygon
            points={`${520 + sway},295 ${560 + sway},295 ${920 + sway},1650 ${160 + sway},1650`}
            fill="url(#beamGrad)"
            opacity={lanternGlow}
          />
        </g>
        <circle cx={540 + sway} cy="300" r="240" fill="#f59e0b" opacity={lanternGlow * 0.25} />
        <line x1="540" y1="0" x2={540 + sway} y2="285" stroke="#3f3f46" strokeWidth="4" />
        <circle cx={540 + sway} cy="298" r="16" fill="#fde047" />
      </svg>

      {/* Canlandırılmış Karakter Kadrajı */}
      <AbsoluteFill
        style={{
          justifyContent: "center",
          alignItems: "center",
          paddingTop: 110,
          paddingBottom: 220,
        }}
      >
        <div
          style={{
            width: 840,
            height: 1100,
            borderRadius: 32,
            overflow: "hidden",
            position: "relative",
            border: `2px solid ${char.accentColor}66`,
            boxShadow: `0 32px 96px rgba(0,0,0,0.9), 0 0 70px ${char.accentColor}38`,
            opacity: interpolate(enter, [0, 1], [0.4, 1]),
            transform: `translateY(${interpolate(enter, [0, 1], [28, 0]) + breatheY - speakBounce}px) scale(${
              breatheScale * speakScale
            })`,
          }}
        >
          {/* Karakter Görseli (Etiketleri kesip sadece karaktere odaklanır + kafa/nefes hareketi) */}
          <Img
            src={staticFile(char.file)}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              objectPosition: targetPos,
              transform: `scale(${baseScale}) translateX(${camX}px) rotate(${headTilt}deg)`,
              transformOrigin: "50% 40%",
            }}
          />

          {/* Konuşma / Lamba Parlaması Overlay */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              background: `radial-gradient(circle at 50% 35%, rgba(251, 191, 36, ${
                isSpeaking ? 0.16 : 0.06
              }) 0%, transparent 62%)`,
              mixBlendMode: "screen",
              pointerEvents: "none",
            }}
          />

          {/* Koyu Alt/Üst Vinyet */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              background:
                "linear-gradient(180deg, rgba(6,7,10,0.6) 0%, rgba(6,7,10,0.02) 32%, rgba(6,7,10,0.18) 68%, rgba(6,7,10,0.92) 100%)",
            }}
          />

          {/* Karakter İsim Etiketi & Canlı Konuşma İndikatörü */}
          <div
            style={{
              position: "absolute",
              top: 24,
              left: 24,
              display: "flex",
              alignItems: "center",
              gap: 10,
              padding: "8px 18px",
              borderRadius: 12,
              background: "rgba(9, 10, 15, 0.82)",
              border: `1px solid ${char.accentColor}99`,
              color: "#fbbf24",
              fontSize: 22,
              fontWeight: 800,
              letterSpacing: 3,
            }}
          >
            <span
              style={{
                width: 10,
                height: 10,
                borderRadius: "50%",
                background: isSpeaking ? "#22c55e" : char.accentColor,
                boxShadow: isSpeaking ? "0 0 12px #22c55e" : "none",
              }}
            />
            {char.label} • BÖLÜM {episode}
          </div>
        </div>
      </AbsoluteFill>

      {/* Uçuşan Toz Zerreleri / Kıvılcımlar */}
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

      {/* Alt Sahne Adı */}
      <div
        style={{
          position: "absolute",
          top: 260,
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
        {beatTitle.toUpperCase()}
      </div>
    </AbsoluteFill>
  );
};
