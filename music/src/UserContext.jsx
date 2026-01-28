import React, { createContext, useEffect, useRef, useState } from 'react'
import { songsData } from './songs'
export const datacontext = createContext()

const UserContext = ({ children }) => {
    let audioRef = useRef(new Audio())
    const [index, setindex] = useState(0)
    const [isplaying,setisplaying]= useState(false)

 function playSong(){
    setisplaying(true)
    
    audioRef.current.play()
 }
 function pauseSong(){
    setisplaying(false)
    audioRef.current.pause()
 }
 function nextSong(){

    if(index===songsData.length-1){     //index never equal to songsdata.length
        setindex(0)
    }
    else{
        setindex(index+1)
    }
 }
 function previousSong(){
    
    if(index===0){
        setindex(songsData.length-1)
    }
    else{
        setindex(index-1)
    }
 }



    useEffect(() => {
        audioRef.current.src = songsData[index].song
        audioRef.current.load()
        if(isplaying){
            audioRef.current.play()
        }
     
    }, [index])
    const value = {
        audioRef,
        index,
        setindex,
        isplaying,
        setisplaying,
        playSong,
        pauseSong,
        nextSong,
        previousSong
    }
    return (
        <div>
            <datacontext.Provider value={value}>
                {children}
            </datacontext.Provider>
        </div>
    )
}

export default UserContext