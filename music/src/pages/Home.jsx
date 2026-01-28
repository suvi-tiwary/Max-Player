import React, { useContext } from 'react'
import { songsData } from '../songs'
import musicanim from "../assets/musicanim.webp"
import { MdSkipPrevious } from "react-icons/md";
import { IoMdPlay } from "react-icons/io";
import { MdSkipNext } from "react-icons/md";
import { datacontext } from '../UserContext';
import { MdOutlinePause } from "react-icons/md";
import {useState,useEffect,useRef} from "react"
import Card from '../components/Card';
import { IoIosArrowDown } from "react-icons/io";
import Player from '../components/Player';

export const Home = () => {
  let {audioRef,isplaying,setisplaying,playSong,pauseSong,nextSong,index,setindex,previousSong}= useContext(datacontext)
  let [range,setRange]=useState(0)
  let [arrow,setArrow]=useState(false)



function handleRange(e){
let newrange=e.target.value
setRange(newrange)
let duration=audioRef.current.duration
audioRef.current.currentTime=(duration*newrange)/100
}

useEffect(()=>{
  const update=()=>{   // function syntax
    let duration=audioRef.current.duration
    let currentTime=audioRef.current.currentTime
    let progress=(currentTime/duration)*100
    setRange(progress)
 
  }
  audioRef.current.addEventListener("timeupdate",update)
})
  return (
  

 <div className='w-full h-screen bg-black flex relative'>
 <IoIosArrowDown className='absolute top-16 left-4 text-white text-[23px] md:hidden' onClick={()=>setArrow(prev=>!prev)}/> 
{!arrow?<>  <div className='md:w-[50%] w-full h-full flex justify-start items-center flex-col pt-[90px] gap-2'>
  <h1 className='text-white text-[20px] font-semibold'>now playing</h1>
  <div className='max-w-[230px] w-[80%] h-[230px] relative '>
    <img className='rounded-md w-full h-full object-fill' src={songsData[index].image} alt="" />
    {isplaying?    <div className=' w-full h-full bg-black opacity-[0.5] absolute top-0 flex justify-center items-center'>
      <img src={musicanim} alt="" className='w-[60%]' />
    </div>:null}

  </div>

  <h1 className='text-white text-[27px] font-bold md:m-0 m-4'>{songsData[index].name}</h1>
  <h1 className='text-slate-400 text-[14px] font-bold text-center'>{songsData[index].singer}</h1> 
  <div className='w-[60%] md:w-[40%] flex justify-center items-center pt-3 md:m-0 m-8'>
    <input id='range' type="range" className=' appearance-none w-[100%] h-[4px] rounded-md bg-slate-600 relative ' value={range} onChange={handleRange} />  
    <div className='`bg-white h-[4px] absolute`'></div>
  </div>
  <div className='w-full flex justify-center items-center md:gap-4 gap-7 text-white pt-4'>
  <MdSkipPrevious  className='w-[30px] h-[30px] hover:text-slate-600 transition-all cursor-pointer 'onClick={()=>previousSong()} />
  {!isplaying?  <div>
  <IoMdPlay className='w-[36px] h-[36px] bg-white rounded-full text-black p-[10px] hover:bg-slate-600 transition-all duration-[0.3s]  cursor-pointer ' onClick={()=>playSong()}/>
  </div>
  : 
   <div>
  <MdOutlinePause  className='w-[36px] h-[36px] bg-white rounded-full text-black p-[10px] hover:bg-slate-600 transition-all duration-[0.3s]  cursor-pointer ' onClick={()=>pauseSong()}/>
  </div>}


  <MdSkipNext className='w-[30px] h-[30px] hover:text-slate-600 transition-all cursor-pointer ' onClick={()=>nextSong()} />
  </div>
</div>
<div id='right' className='md:w-[50%] hidden md:flex pt-[90px] flex-col gap-4 overflow-auto pb-4  '>

{
  songsData.map((song)=>(    // here {} is not rendering so use ()
    <Card name={song.name} singer={song.singer} image={song.image} id={song.id-1}/>
  ))
}
</div></>:<div id='right' className='md:w-[50%] w-full h-[80%] flex pt-[90px] flex-col gap-4 overflow-auto pb-4  '>
<Player className='md:hidden' />
{
  songsData.map((song)=>(    // here {} is not rendering so use ()
    <Card name={song.name} singer={song.singer} image={song.image} id={song.id-1}/>
  ))
}
</div>}


 </div>
 
  )
}
