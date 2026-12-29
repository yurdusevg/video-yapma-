import React from "react";
import { Composition } from "remotion";
import { EPISODES } from "./episodes";
import { SeriesEpisode, SeriesEpisodeProps } from "./SeriesEpisode";

export const Root: React.FC = () => {
  const defaultProps: SeriesEpisodeProps = {
    episodeNumber: 1,
    enableAudio: false,
    musicVolume: 0.45,
    voiceVolume: 1.0,
  };

  return (
    <>
      <Composition
        id="MehmetBordoSeries"
        component={SeriesEpisode}
        durationInFrames={3600}
        fps={30}
        width={1080}
        height={1920}
        defaultProps={defaultProps}
      />
      {EPISODES.map((ep) => (
        <Composition
          key={ep.code}
          id={`MehmetBordo-${ep.code}`}
          component={SeriesEpisode}
          durationInFrames={ep.durationInFrames}
          fps={30}
          width={1080}
          height={1920}
          defaultProps={{
            episodeNumber: ep.episode,
            enableAudio: false,
            musicVolume: 0.45,
            voiceVolume: 1.0,
          }}
        />
      ))}
    </>
  );
};
