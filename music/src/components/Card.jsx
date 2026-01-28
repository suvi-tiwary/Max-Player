import React, { useContext } from 'react'
import { songsData } from '../songs'
import { RiPlayListLine } from "react-icons/ri";
import { FaRegHeart } from "react-icons/fa";
import { datacontext } from '../UserContext';
import { useDispatch, useSelector } from 'react-redux';
import { AddSong, RemoveSong } from '../redux/playlistSlice';
import { MdOutlinePlaylistRemove } from "react-icons/md";
import { LikeSong, RemoveLikeSong } from '../redux/likeSlice';
import { IoHeart } from "react-icons/io5";

const Card = ({name,singer,image,id}) => {
    let {index,setindex,playSong}=useContext(datacontext)
    let dispatch=useDispatch()
    let songs=useSelector(state=>state.playlist)
    const songExistInPlaylist=songs.some((song)=>song.id===id)    // here the {} for song.id===id cretes a lot problem  because with {} we have to return it and without it it automatically return

    let likesong=useSelector(state=>state.like)
    const songliked=likesong.some((song)=>song.id===id)
    return (
        <>
            <div className='w-[93%] md:h-[100px] h-[80px] bg-gray-800 rounded-lg flex justify-between items-center hover:bg-gray-600 transition-all p-1 ml-4' >
                <div className=' flex md:p-[15px] w-[80%]  cursor-pointer' onClick={()=>{
                    setindex(id)
                    playSong()}}>
                    <img className='w-[80px] h-[60px] md:h-[80px] rounded-[18px] md:rounded-lg m-2'  src={image} alt="" />
                    <div className='' >
                        <h1 className='text-white font-bold pl-[21px] pt-2 text-[21px]'>{name}</h1>
                        <div className='text-slate-400 text-[9px] pl-[27px]  '>{singer}</div>
                    </div>

                </div>
          

                <div className='w-[20%] flex gap-[31px] m-1 '>
                    {!songExistInPlaylist?     <RiPlayListLine className='text-white text-[21px] cursor-pointer ' onClick={()=>{
                    dispatch(AddSong({name:name,singer:singer,image:image,id:id}))
                }}/>:     <MdOutlinePlaylistRemove className='text-white text-[21px] cursor-pointer ' onClick={()=>{
                    dispatch(RemoveSong({id:id}))
                }}/>}
        

{!songliked?  <FaRegHeart  className='text-white text-[21px] cursor-pointer' onClick={()=>{
                    dispatch(LikeSong({name:name,singer:singer,image:image,id:id}))
                }}/>: <IoHeart  className='text-white text-[21px] cursor-pointer' onClick={()=>{
                    dispatch(RemoveLikeSong({id}))
                }}/>}
              
                </div>
            </div>
        </>
    )
}

export default Card