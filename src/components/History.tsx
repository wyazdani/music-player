import { type FC } from "react";
import type { Song } from "../types/song";
import SongEntity from "./SongEntity";

type Props = {
  history: Song[];
  playSong: (index: number) => void;
};

const History: FC<Props> = ({ history, playSong }) => {
  return (
    <div className="bg-gray-800/30 backdrop-blur-sm rounded-2xl p-6">
      <h2 className="text-xl font-semibold mb-4">Recently Played</h2>
      <div className="space-y-3 max-h-60 overflow-y-auto ">
        {history.length === 0 ? (
          <div className="text-gray-400 h-40 flex items-center justify-center">
            No history yet
          </div>
        ) : (
          history.map((song, index) => (
            <SongEntity
              key={`${song.id}`}
              index={index}
              data={song}
              playSong={playSong}
              hideIndex
              hideGenre
              hideRemove
            />
          ))
        )}
      </div>
    </div>
  );
};

export default History;
