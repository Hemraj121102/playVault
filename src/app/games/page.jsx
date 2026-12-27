
import { Card } from "@/component/card"
export default function Games() {
    return (
        <>
       <div className="w-full text-white my-3">
       <div className="max-w-7xl mx-auto"><h2 className="text-3xl uppercase font-bold my-4"><span className="text-purple-800">n</span>ew games</h2></div>
         <div className="max-w-7xl my-2 mx-auto flex flex-wrap justify-center items-center gap-2 p-2">
           
            <Card gametitle="game 1" gamelink="/games/game.html" gameimage="/game_images/game1.png" />
            <Card gametitle="game 1" gamelink="/games/3dcar_racing.html" gameimage="/game_images/3dcar_racing.png" />
            <Card gametitle="game 1" gamelink="/games/bubble_shooter.html" gameimage="/game_images/bubble_shooter.png" />
           
            
            
        </div>
       </div>
        </>
    )
}