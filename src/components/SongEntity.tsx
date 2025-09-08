import { type FC } from "react";
import type { Song } from "../types/song";
import { X } from "lucide-react";

type Props = {
  index: number;
  data: Song;
  playSong: (index: number) => void;
  removeSongFromQueue?: (id: number) => void;
  hideIndex?: boolean;
  hideGenre?: boolean;
  hideRemove?: boolean;
};

const SongEntity: FC<Props> = ({
  index,
  data,
  playSong,
  removeSongFromQueue,
  hideIndex,
  hideGenre,
  hideRemove,
}) => {
  return (
    <div
      className="flex items-center space-x-3 p-3 rounded-lg bg-gray-500/30 hover:bg-gray-500/40 transition-colors group"
      onClick={() => playSong(index)}
    >
      <div className="flex items-center space-x-3 flex-1 min-w-0 text-left group-hover:text-pink-400 transition-colors">
        {!hideIndex && (
          <span className="mr-4 ml-2 text-sm text-gray-400 group-hover:text-pink-400">
            {index + 1}
          </span>
        )}
        <img
          src={data.coverImage}
          alt={data.title}
          className="w-12 h-12 rounded object-cover text-xs"
        />
        <div className="flex-1 min-w-0">
          <p className="font-medium truncate">{data.title}</p>
          <p className="text-sm text-gray-400 truncate">{data.artist}</p>
        </div>
        {!hideGenre && (
          <span className="text-xs text-gray-400 px-2 py-1 bg-pink-600/10 rounded-full">
            {data.genre}
          </span>
        )}
      </div>
      {!hideRemove && (
        <button
          onClick={(e) => {
            e.stopPropagation();
            removeSongFromQueue?.(data.id);
          }}
          className="p-2 text-gray-300 hover:text-red-400 opacity-0 group-hover:opacity-100 transition-all"
        >
          <X size={16} />
        </button>
      )}
    </div>
  );
};

export default SongEntity;
