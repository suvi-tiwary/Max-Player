import React from 'react'
import { TiHome } from "react-icons/ti";
import { IoSearchSharp } from "react-icons/io5";
import { RiPlayListLine } from "react-icons/ri";
import { FaHeart } from "react-icons/fa";
import { Link } from 'react-router-dom';

export const Navbar = () => {
  return (
   <nav className='w-full h-[70px] bg-black text-white flex justify-around md:justify-center items-center gap-[50px] fixed bottom-0 md:top-0 z-10 '>
    <Link to={"/"} className='w-[30px] h-[30px] text-bold'><TiHome /></Link>
    <Link to={"/search"} className='w-[30px] h-[30px] text-bold'><IoSearchSharp /></Link>
    <Link to={"/playlist"} className='w-[30px] h-[30px] text-bold'>   <RiPlayListLine /></Link>
    <Link to={"/like"} className='w-[30px] h-[30px] text-bold'>  <FaHeart /></Link>
   </nav>
  )
}
