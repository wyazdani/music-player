import { type FC } from "react";
import type { Song } from "../types/song";
import SongEntity from "./SongEntity";

type Props = {
  queue: Song[];
  playSong: (index: number) => void;
  removeSongFromQueue: (id: number) => void;
};

const Queue: FC<Props> = ({ queue, playSong, removeSongFromQueue }) => {
  return (
    <div className="mt-8 bg-gray-800/30 backdrop-blur-sm rounded-2xl p-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-semibold">Up Next</h2>
        <span className="text-sm text-gray-400">{queue.length} songs</span>
      </div>
      <div className="space-y-2 max-h-96 overflow-y-auto">
        {queue.map((song: Song, index: number) => (
          <SongEntity
            key={`${index}`}
            index={index}
            data={song}
            playSong={playSong}
            removeSongFromQueue={removeSongFromQueue}
          />
        ))}
      </div>
    </div>
  );
};

export default Queue;
