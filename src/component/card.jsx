import Link from "next/link"
export function Card(props){
    return(
       <>
       <div className="min-w-50 max-w-100 h-100 p-4 flex flex-col justify-between  rounded-2xl border box-border">
        <img src={props.gameimage} alt="" width="95%" className="rounded-2xl mb-2 mx-auto" />
       <div className="flex flex-col ml-1">
         <p className="px-0.5 bg-blue-300 text-black rounded-3xl w-20 flex justify-center items-center">action</p>
        <h3 className="text-xl my-2 capitalize">{props.gametitle}</h3>
        <Link href={props.gamelink} className="p-1 px-2 flex justify-center items-center rounded w-20 bg-blue-700 ">play</Link>
       </div>


       </div>
       </>
    )
}