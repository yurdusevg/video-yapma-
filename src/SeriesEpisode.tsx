import React from "react";
import {
  AbsoluteFill,
  Audio,
  interpolate,
  Sequence,
  staticFile,
  useCurrentFrame,
} from "remotion";
import { EPISODES } from "./episodes";
import { CharacterId, DayiHouse2D } from "./scenes/DayiHouse2D";

export type SeriesEpisodeProps = {
  episodeNumber: number;
  enableAudio?: boolean;
  musicVolume?: number;
  voiceVolume?: number;
};

const inferCharacter = (text: string, beatLocation: string): CharacterId => {
  const lower = `${text} ${beatLocation}`.toLowerCase();
  if (lower.includes("erdem")) return "erdem";
  if (lower.includes("yenge")) return "yenge";
  if (lower.includes("dayı") || lower.includes("dayi")) return "dayi";
  return "mehmet";
};

const inferSpeakerTag = (text: string, beatLocation: string): string => {
  const char = inferCharacter(text, beatLocation).toUpperCase();
  const shortLoc = beatLocation.replace("Dayı Evi - ", "").toUpperCase();
  return `${char} • ${shortLoc}`;
};

export const SeriesEpisode: React.FC<SeriesEpisodeProps> = ({
  episodeNumber,
  enableAudio = false,
  musicVolume = 0.45,
  voiceVolume = 1.0,
}) => {
  const frame = useCurrentFrame();
  const spec = EPISODES.find((e) => e.episode === episodeNumber) ?? EPISODES[0];

  const activeBeatIndex = Math.max(
    0,
    spec.beats.findIndex(
      (b) => frame >= b.startFrame && frame < b.startFrame + b.durationInFrames
    )
  );
  const activeBeat = spec.beats[activeBeatIndex] ?? spec.beats[spec.beats.length - 1];

  const activeCaption = spec.captions.find(
    (c) => frame >= c.startFrame && frame <= c.endFrame
  );

  const captionOpacity = activeCaption
    ? interpolate(
        frame,
        [
          activeCaption.startFrame,
          activeCaption.startFrame + 8,
          activeCaption.endFrame - 8,
          activeCaption.endFrame,
        ],
        [0, 1, 1, 0],
        { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
      )
    : 0;

  // Açılış kancası (ilk 5 saniye: 0-150 kare)
  const hookOpacity = interpolate(frame, [0, 12, 130, 155], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const activeCharacter = inferCharacter(
    activeCaption?.text ?? activeBeat.visualFocus,
    activeBeat.location
  );
  const speakerTag = inferSpeakerTag(
    activeCaption?.text ?? activeBeat.visualFocus,
    activeBeat.location
  );

  const epFolder = `ep${String(spec.episode).padStart(2, "0")}`;

  // Kelime kelime karaoke vurgusu
  const words = activeCaption ? activeCaption.text.split(" ") : [];
  const activeWordIndex =
    activeCaption && words.length > 0
      ? Math.min(
          words.length - 1,
          Math.floor(
            interpolate(
              frame,
              [activeCaption.startFrame, activeCaption.endFrame],
              [0, words.length],
              { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
            )
          )
        )
      : -1;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#07080c",
        overflow: "hidden",
        fontFamily: "system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif",
      }}
    >
      <DayiHouse2D
        episode={spec.episode}
        beatTitle={activeBeat.title}
        beatIndex={activeBeatIndex}
        activeCharacter={activeCharacter}
        isSpeaking={Boolean(activeCaption)}
      />

      {/* Sağ Üst Kanal Filigranı */}
      <div
        style={{
          position: "absolute",
          top: 56,
          right: 54,
          color: "rgba(255, 255, 255, 0.35)",
          fontSize: 22,
          fontWeight: 700,
          letterSpacing: 1.5,
        }}
      >
        @dayievi.tv
      </div>

      {/* Üst Sezon Başlığı & Kırmızı/Bordo Bölüm Rozeti (@sensec.tv stili) */}
      <div
        style={{
          position: "absolute",
          top: 108,
          left: 56,
          right: 56,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <div
          style={{
            color: "#e5e7eb",
            fontSize: 24,
            fontWeight: 800,
            letterSpacing: 4,
            textShadow: "0 2px 10px rgba(0,0,0,0.9)",
          }}
        >
          — DAYI EVİ • 1. SEZON —
        </div>
        <div
          style={{
            background: "#b91c1c",
            color: "#ffffff",
            fontSize: 26,
            fontWeight: 900,
            letterSpacing: 2,
            padding: "10px 22px",
            borderRadius: 12,
            boxShadow: "0 8px 24px rgba(185, 28, 28, 0.55)",
          }}
        >
          BÖLÜM {spec.episode}
        </div>
      </div>

      {/* Açılış Kancası (İlk 5 sn) */}
      {hookOpacity > 0.01 ? (
        <div
          style={{
            position: "absolute",
            top: 320,
            left: 72,
            right: 72,
            opacity: hookOpacity,
            textAlign: "center",
            color: "#ffffff",
            fontSize: 46,
            fontWeight: 900,
            lineHeight: 1.2,
            textTransform: "uppercase",
            textShadow: "0 4px 18px rgba(0,0,0,0.95), 0 0 24px rgba(245, 158, 11, 0.4)",
          }}
        >
          {spec.title}
        </div>
      ) : null}

      {/* Alt Altyazı Alanı: Konuşmacı Etiketi + Karaoke Vurgulu Kalın Beyaz Yazı */}
      {activeCaption ? (
        <AbsoluteFill
          style={{
            justifyContent: "flex-end",
            alignItems: "center",
            paddingLeft: 64,
            paddingRight: 64,
            paddingBottom: 230,
            pointerEvents: "none",
          }}
        >
          <div
            style={{
              opacity: captionOpacity,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 12,
            }}
          >
            <div
              style={{
                color: "#fbbf24",
                fontSize: 24,
                fontWeight: 800,
                letterSpacing: 3,
                textTransform: "uppercase",
                textShadow: "0 2px 10px rgba(0,0,0,0.95)",
              }}
            >
              {speakerTag}
            </div>
            <div
              style={{
                textAlign: "center",
                fontSize: 46,
                fontWeight: 900,
                lineHeight: 1.28,
                textShadow:
                  "0 4px 0 #000000, 0 -2px 0 #000000, 2px 0 0 #000000, -2px 0 0 #000000, 0 8px 24px rgba(0,0,0,0.95)",
              }}
            >
              {words.map((word, idx) => (
                <span
                  key={`${activeCaption.startFrame}-${idx}`}
                  style={{
                    color: idx === activeWordIndex ? "#f59e0b" : "#ffffff",
                    marginRight: idx < words.length - 1 ? 12 : 0,
                    display: "inline-block",
                    transform: idx === activeWordIndex ? "scale(1.06)" : "scale(1)",
                  }}
                >
                  {word}
                </span>
              ))}
            </div>
          </div>
        </AbsoluteFill>
      ) : null}

      {enableAudio ? (
        <>
          <Sequence from={0}>
            <Audio src={staticFile(`${epFolder}/music.mp3`)} volume={musicVolume} loop />
          </Sequence>
          <Sequence from={30}>
            <Audio src={staticFile(`${epFolder}/voiceover.mp3`)} volume={voiceVolume} />
          </Sequence>
        </>
      ) : null}
    </AbsoluteFill>
  );
};
