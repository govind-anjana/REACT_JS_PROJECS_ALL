import { createSlice } from "@reduxjs/toolkit"

// const initialState={
//     value:0,
// }
export const counterSlice=createSlice({
    name:'counter',
    initialState:0,
    reducers:{
        increment:(state)=>{return state+1},
        decrement:(s)=>s-1,
        num10:(state)=>state+10,
        rem10:(s)=>s-10,
    }
})
export const {increment,decrement,num10,rem10}=counterSlice.actions

export default counterSlice.reducer