import { configureStore } from "@reduxjs/toolkit"
import playlistSlice from "./playlistSlice"
import likeSlice from "./likeSlice"
export const store=configureStore({
    reducer:{
        playlist:playlistSlice,
        like:likeSlice
    }
})