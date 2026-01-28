import React from 'react'
import Player from '../components/Player'
import { useSelector } from 'react-redux'
import Card from '../components/Card'

const Playlist = () => {
  let songs=useSelector(state=>state.playlist)
  console.log(songs)
  return (
    <div className='w-full h-screen bg-black flex flex-col justify-start items-center md:pt-[80px] pt-[20px] overflow-auto'>
<Player/>
{songs.length>0?<><h1 className='text-slate-600 pt-[5px] text-[30px] font-bold mb-3'>playlist song </h1>
<div className='flex flex-col gap-4 h-[80%] md:w-[70%] w-full justify-start items-center pr-4 overflow-auto'>
  {songs.map((song)=>{
    return(
    <Card name={song.name} singer={song.singer} image={song.image} id={song.id} />)
  })}
</div></>:<div className='text-slate-600 text-[23px] pt-[180px] font-bold'> NO songs in playlist ...</div>}

    </div>
  )
}

export default Playlist