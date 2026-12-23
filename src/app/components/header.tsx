import { Clapperboard } from "lucide-react";
import { ModeToggle } from "./modeToggle";

export const Header = () => {
  return (
    <div className="w-full flex justify-center items-center py-4 border-b shadow[0px 0px 20px 0px #ddb7ff33]">
      <div className="w-7xl flex justify-between px-4">
        <div className="flex items-center">
          <div className="p-2 dark:bg-white bg-black text-white rounded-lg dark:text-black">
            <Clapperboard />
          </div>
          <h2 className="font-bold text-2xl ml-2">Box Office</h2>
        </div>
        <ModeToggle />
      </div>
    </div>
  );
};
