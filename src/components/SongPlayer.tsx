import { type Dispatch, type FC, type SetStateAction } from "react";
import type { Song } from "../types/song";
import { Pause, Play, SkipBack, SkipForward } from "lucide-react";

type Props = {
  currentSong: Song;
  isPlaying: boolean;
  setIsPlaying: Dispatch<SetStateAction<boolean>>;
  queue: Song[];
  history: Song[];
  playPrevious: () => void;
  playNext: () => void;
};

const SongPlayer: FC<Props> = ({
  currentSong,
  isPlaying,
  setIsPlaying,
  queue,
  history,
  playPrevious,
  playNext,
}) => {
  return (
    <div className="bg-gray-800/30 backdrop-blur-sm rounded-2xl p-6">
      <h2 className="text-xl font-semibold mb-4">Now Playing</h2>
      <div className="flex items-center space-x-4 mb-6">
        <img
          src={currentSong.coverImage}
          alt={currentSong.title}
          className="w-20 h-20 rounded-lg object-cover shadow-lg text-sm"
        />
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-lg truncate">
            {currentSong.title}
          </h3>
          <p className="text-gray-300 truncate">{currentSong.artist}</p>
          <p className="text-sm text-gray-400 truncate">{currentSong.album}</p>
          <span className="inline-block mt-1 px-2 py-1 bg-pink-300/30 text-purple-300 text-xs rounded-full">
            {currentSong.genre}
          </span>
        </div>
      </div>

      {/* Controls */}
      <div className="flex items-center justify-center space-x-4">
        <button
          onClick={playPrevious}
          disabled={history.length === 0}
          className="p-3 rounded-full bg-gray-500/40 hover:bg-gray-500/60 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          <SkipBack size={20} />
        </button>
        <button
          onClick={() => setIsPlaying(!isPlaying)}
          className="p-4 rounded-full bg-gradient-to-r from-pink-500 to-purple-500 hover:from-pink-600 hover:to-purple-600 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:scale-105"
        >
          {isPlaying ? <Pause size={24} /> : <Play size={24} />}
        </button>
        <button
          onClick={playNext}
          disabled={queue.length === 0}
          className="p-3 rounded-full bg-gray-500/40 hover:bg-gray-500/60 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          <SkipForward size={20} />
        </button>
      </div>
    </div>
  );
};

export default SongPlayer;
