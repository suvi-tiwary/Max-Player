import React, { useEffect, useState } from 'react'
import Player from '../components/Player'
import { songsData } from '../songs'
import Card from '../components/Card'


export const Search = () => {

  let [input,setInput]=useState("")
  let [newArr,setnewArr]=useState([])

  useEffect(()=>{
let a=songsData.filter((song)=>(song.name.toLowerCase().includes(input)))  || (song.singer.toLowerCase().includes(input))
setnewArr(a)
  },[input])
  return (
    <div className='w-full h-screen bg-black flex flex-col justify-start items-center md:pt-[80px] pt-[20px] overflow-auto'>
  <form action="" className='w-[80%] max-w-[70%] h-[50px] rounded-lg overflow-hidden' onSubmit={((e)=>{
    e.preventDefault()
  })}>
    <input type="text" placeholder='search song' className='w-[100%] h-[100%] font-bold text-[23px] p-3 text-white  bg-slate-600' onChange={(e)=>
      setInput(e.target.value)
    } value={input} />
  </form>
  {input?    <div className='flex flex-col gap-4 m-3 h-[80%] md:w-[70%] w-[98%] justify-start items-center pb-12 flex-grow'>
      {newArr.map((song)=>(
        <Card name={song.name} image={song.image} singer={song.singer} id={song.id-1}/>
      ))}
    </div>:<div className='text-slate-400 text-[30px] pt-[170px]'>search song ...</div>}

      <Player/>
    </div>
  )
}
