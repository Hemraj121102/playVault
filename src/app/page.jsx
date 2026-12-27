import { Banner } from "@/component/banner";
import { Card } from "@/component/card";

export default function Home() {
  return (
    <>
      <Banner />
      <main className="w-full text-white bg-gray-800-600  z-10 ">
        <div className="max-w-[1280] mx-auto p-2">
            <h2 className="uppercase font-bold my-3 text-4xl"><span className="text-purple-800">t</span>op game</h2>
          <div className="topgames max-w-7xl mx-auto flex flex-wrap justify-center items-center gap-2 p-2">
            <Card gametitle="game 1" gamelink="/games/game.html" gameimage="/game_images/game1.png" />
            <Card gametitle="game 1" gamelink="/games/3dcar_racing.html" gameimage="/game_images/3dcar_racing.png" />
             <Card gametitle="game 1" gamelink="/games/bubble_shooter.html" gameimage="/game_images/bubble_shooter.png" />
            
          </div>
        </div>

      </main>




    </>
  );
}