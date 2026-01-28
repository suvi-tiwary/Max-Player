import React, { useContext } from 'react'
import { songsData } from '../songs'
import { IoMdPlay } from "react-icons/io";
import { datacontext } from '../UserContext';
import { MdOutlinePause } from "react-icons/md";

const Player = () => {
    let {playSong,pauseSong,index,setindex,isplaying,setisplaying}=useContext(datacontext)
  return (
    <div className='w-[100vw] md:w-[65%] h-[70px] bg-white rounded-t-[23px] text-black flex justify-center  absolute bottom-[70px] md:bottom-0 md:left-64  '>
<div className='w-[80%] flex gap-3 '>
    <img className='w-[90px] h-[80px] p-2 rounded-[23px] pl-1' src={songsData[index].image} alt=""   style={{ boxShadow: '0 4px 4px rgba(0, 0, 0, 0.3)' }} />
    <h1 className='text-bold text-[27px] pt-3'>{songsData[index].name}</h1>
</div>
 {!isplaying ? 
              <div>
                <IoMdPlay className='w-[50px] h-[50px] bg-black rounded-full text-white p-[15px] m-3 hover:bg-slate-600 transition-all duration-[0.3s]  cursor-pointer ' onClick={() => playSong()} />
              </div> 
              : 
              <div>
                <MdOutlinePause className='w-[50px] h-[50px] bg-black rounded-full text-white p-[15px] m-3 hover:bg-slate-600 transition-all duration-[0.3s]  cursor-pointer ' onClick={() => pauseSong()} />
              </div>}
    </div>
  )
}

export default Player