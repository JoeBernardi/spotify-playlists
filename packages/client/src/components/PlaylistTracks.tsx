import type { Track } from "@spotify-playlists/shared";
import ClockIcon from "../assets/img/icons/clock.svg?react";

interface PlaylistTracksProps {
  tracks: Track[];
  showDates?: boolean;
}

const PlaylistTracks = ({ tracks, showDates = false }: PlaylistTracksProps) => {
  return (
    <table className="playlist-tracks">
      <thead className="playlist-tracks-info">
        <tr>
          <th className="playlist-tracks-info-type title" scope="col">
            Title
          </th>
          <th className="playlist-tracks-info-type artist" scope="col">
            Artist
          </th>
          <th className="playlist-tracks-info-type album" scope="col">
            Album
          </th>
          <th className="playlist-tracks-info-type length icon" scope="col">
            <ClockIcon />
          </th>
          {showDates && (
            <th className="playlist-tracks-info-type date" scope="col">
              Playlist
            </th>
          )}
        </tr>
      </thead>
      <tbody>
        {tracks.map((track) => {
          return (
            <tr
              className="playlist-tracks-track"
              key={`${track.playlistUrl}-${track.id}`}
              style={{ height: "44px" }}
            >
              <td className="playlist-tracks-track-info title">
                <a target="_blank" rel="noopener noreferrer" href={track.url}>
                  {track.title}
                </a>
              </td>
              <td className="playlist-tracks-track-info artist">
                {track.artist.map((artist, index) => (
                  <span key={`${artist.url}-${artist.name}`}>
                    {index > 0 && ", "}
                    <a target="_blank" rel="noopener noreferrer" href={artist.url}>
                      {artist.name}
                    </a>
                  </span>
                ))}
              </td>
              <td className="playlist-tracks-track-info album">
                <a target="_blank" rel="noopener noreferrer" href={track.album.url}>
                  {track.album.name}
                </a>
              </td>
              <td className="playlist-tracks-track-info length">
                {track.length.readable_length}
              </td>
              {showDates && (
                <td className="playlist-tracks-track-info date">
                  <a target="_blank" rel="noopener noreferrer" href={track.playlistUrl}>
                    {track.date}
                  </a>
                </td>
              )}
            </tr>
          );
        })}
      </tbody>
    </table>
  );
};

export default PlaylistTracks;
