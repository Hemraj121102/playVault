"use client"
import Link from "next/link";
import { FaHome } from "react-icons/fa";
import { IoGameControllerOutline } from "react-icons/io5"
import { GoTrophy } from "react-icons/go";
import { FaRegUser } from "react-icons/fa";
import { FaBars } from "react-icons/fa";
import { IoMdClose } from "react-icons/io";
import {useState} from "react"

function Header(){
const [open,setopen ]=useState(false);
    return(
        <>
        <header className="w-full text-white bg-black sticky top-0 z-50 ">
            <div className="max-w-[1280] mx-auto flex justify-between items-center p-2">
                <div className="logo text-2xl text-purple-800 font-extrabold ">Game On</div>
                <nav className="hidden md:block">
                    <ul className="flex gap-7">
                        <li ><Link  className="flex justify-center items-center gap-2" href="/#"><FaHome />  Home</Link> </li>
                        <li ><Link className="flex justify-center items-center gap-2" href="/games"><IoGameControllerOutline /> Game</Link> </li>
                        <li > <Link className="flex justify-center items-center gap-2" href="/rewards"><GoTrophy />Rewards</Link> </li>
                        <li > <Link className="flex justify-center items-center gap-2" href="/my_profile"><FaRegUser />My Profile</Link> </li>
                       
                    </ul>
                </nav>
                <div className="md:hidden" onClick={()=>{setopen(!open)}}><FaBars /></div>
             
            </div>


        </header>
       <div className= {` side_bar md:hidden w-3/4 fixed sm:w-1/2  h-full z-51 py-2 bg-white text-black top-0 right-0 ${open ? "translate-x-0" : "translate-x-full"} `}>
      <nav className=" mt-1 ms-5">
         <div className="md:hidden my-2 mx-1 text-2xl" onClick={()=>{setopen(!open)}}><IoMdClose /></div>
                    <ul className="flex flex-col justify-center items-start gap-7">
                        <li ><Link  className="flex justify-center items-center gap-2" href="/#"><FaHome />  Home</Link> </li>
                        <li ><Link className="flex justify-center items-center gap-2" href="/games"><IoGameControllerOutline /> Game</Link> </li>
                        <li > <Link className="flex justify-center items-center gap-2" href="/rewards"><GoTrophy />Rewards</Link> </li>
                        <li > <Link className="flex justify-center items-center gap-2" href="/my_profile"><FaRegUser />My Profile</Link> </li>
                       
                       
                    </ul>
                </nav>
       </div>
        </>
    )
}

export default Header;