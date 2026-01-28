import { createSlice } from "@reduxjs/toolkit";

const likeSlice=createSlice({
    name:"like",
    initialState:[],
    reducers:{
 LikeSong:(state,action)=>{
  let exist= state.find((song)=>song.id===action.payload.id)
   if(exist){
      return
   }
   else{
      state.push(action.payload)
   }
    
 },

 RemoveLikeSong:(state,action)=>{
   return state.filter((song)=>(song.id!==action.payload.id))
 }
    }
})

export const {LikeSong,RemoveLikeSong} = likeSlice.actions
export default likeSlice.reducer