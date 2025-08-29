import { createSlice } from "@reduxjs/toolkit";

const responsive=createSlice({
    name:"isopen",
    initialState:{
        setIsopen:false
    },
    reducers:{
        handleIsopen:(state)=>{
            state.setIsopen=true
        },
        handleIsclose:(state)=>{
            state.setIsopen=false
        }
    }
})
export const {handleIsopen,handleIsclose}=responsive.actions
export default responsive.reducer