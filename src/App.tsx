import { useCallback, useEffect, useState } from "react";
import GenreFilters from "./components/GenreFilters";
import Header from "./components/Header";
import songs from "./data/songs.json";
import type { Song } from "./types/song";
import SongPlayer from "./components/SongPlayer";
import History from "./components/History";
import Queue from "./components/Queue";
import { shuffleArray } from "./utils";

const genres: string[] = [...new Set(songs.map((item: Song) => item.genre))];

function App() {
  const [selectedGenres, setSelectedGenres] = useState<string[]>([]);
  const [currentSong, setCurrentSong] = useState<Song>(songs[0]);
  const [queue, setQueue] = useState<Song[]>([]);
  const [history, setHistory] = useState<Song[]>([]);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  const getAvailableSongs: () => Song[] = useCallback(() => {
    if (selectedGenres.length === 0) {
      return songs;
    }
    return songs.filter((song) => selectedGenres.includes(song.genre));
  }, [selectedGenres]);

  const handleGenreToggle: (genre: string) => void = (genre) => {
    setSelectedGenres((prev) => {
      if (prev.includes(genre)) {
        return prev.filter((g) => g !== genre);
      }
      return [...prev, genre];
    });
  };

  const playNext: () => void = () => {
    if (queue.length === 0) return;
    const nextSong = queue[0];
    const newHistory = [
      currentSong,
      ...history.filter((song) => song.id != currentSong.id).slice(0, 2),
    ];
    setHistory(newHistory);
    const availableSongs = getAvailableSongs().filter(
      (item) => item.id != currentSong.id
    );
    const nextRandomSong =
      availableSongs[Math.floor(Math.random() * availableSongs.length)];
    setCurrentSong(nextSong);
    setQueue((prev) => [...prev.slice(1), nextRandomSong]);
  };

  const playPrevious: () => void = () => {
    if (history.length === 0) return;
    const previousSong = history[0];
    const newQueue = [currentSong, ...queue];
    setQueue(newQueue);
    setCurrentSong(previousSong);
    setHistory((prev) => prev.slice(1));
  };

  const removeSongFromQueue: (songId: number) => void = (songId) => {
    setQueue((prev) => prev.filter((song) => song.id !== songId));
  };

  const playSongFromQueue: (songIndex: number) => void = (songIndex) => {
    const targetSong = queue[songIndex];
    const newHistory = [currentSong, ...history.slice(0, 2)];
    const newQueue = queue.slice(songIndex + 1);
    setHistory(newHistory);
    setCurrentSong(targetSong);
    setQueue(newQueue);
  };

  const playSongFromHistory: (songIndex: number) => void = (songIndex) => {
    const targetSong = history[songIndex];
    setCurrentSong(targetSong);
  };

  const fillQueue: () => Song[] = useCallback(() => {
    const availableSongs = getAvailableSongs();
    const usedSongIds = new Set([
      currentSong.id,
      ...history.map((s) => s.id),
      ...queue.map((s) => s.id),
    ]);
    const eligibleSongs = availableSongs.filter(
      (song) => !usedSongIds.has(song.id)
    );

    const shuffledSongs = shuffleArray(eligibleSongs);
    const songsNeeded = Math.max(0, 10 - queue.length);

    if (shuffledSongs.length >= songsNeeded) {
      return shuffledSongs.slice(0, songsNeeded);
    } else {
      // If enough eligible songs are not availble then reuse
      const allShuffled = shuffleArray(availableSongs);
      return allShuffled.slice(0, songsNeeded);
    }
  }, [currentSong, queue, history, getAvailableSongs]);

  const refillQueue: () => void = useCallback(() => {
    const newSongs = fillQueue();
    setQueue((prev) => [...prev, ...newSongs]);
  }, [fillQueue]);

  const initializeHistory = () => {
    let savedHistory: string | Song[] = localStorage.getItem(
      "history"
    ) as string;
    savedHistory = savedHistory && JSON.parse(savedHistory as string);
    if (savedHistory?.length > 0) setHistory(savedHistory as Song[]);
  };

  const initializeQueue: () => void = useCallback(() => {
    const availableSongs = getAvailableSongs();
    const shuffledSongs = shuffleArray(
      availableSongs.filter((song) => song.id !== currentSong.id)
    );
    setQueue(shuffledSongs);
  }, [currentSong, getAvailableSongs]);

  useEffect(() => {
    initializeQueue();
  }, [selectedGenres]);

  useEffect(() => {
    initializeHistory();
  }, []);

  useEffect(() => {
    if (queue.length < 10) {
      refillQueue();
    }
  }, [queue.length, refillQueue]);

  useEffect(() => {
    localStorage.setItem("queue", JSON.stringify(queue));
  }, [queue]);

  useEffect(() => {
    localStorage.setItem("history", JSON.stringify(history));
  }, [history]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 to-fuchsia-900 text-white py-8">
      <div className="container mx-auto px-4">
        <Header />
        <GenreFilters
          list={genres}
          selectedGenres={selectedGenres}
          handleGenreToggle={handleGenreToggle}
          clearFilters={() => setSelectedGenres([])}
        />
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <SongPlayer
            currentSong={currentSong}
            isPlaying={isPlaying}
            setIsPlaying={setIsPlaying}
            queue={queue}
            history={history}
            playPrevious={playPrevious}
            playNext={playNext}
          />
          <History history={history} playSong={playSongFromHistory} />
        </div>
        <Queue
          queue={queue}
          playSong={playSongFromQueue}
          removeSongFromQueue={removeSongFromQueue}
        />
      </div>
    </div>
  );
}

export default App;
