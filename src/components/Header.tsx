import { type FC } from "react";

const Header: FC = () => {
  return (
    <div className="flex flex-col items-center mb-8">
      <h1 className="text-4xl font-bold bg-gradient-to-r from-pink-400 to-purple-400 bg-clip-text text-transparent">
        Music Player
      </h1>
    </div>
  );
};

export default Header;
