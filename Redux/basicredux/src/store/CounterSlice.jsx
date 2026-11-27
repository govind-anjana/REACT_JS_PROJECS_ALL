import { createSlice } from "@reduxjs/toolkit";

const CounterSlice=createSlice({
    name:"govind",
    initialState:{
        value:0,
        privecy:false
    },
    reducers:{
        incerement:(state)=>{state.value++},
        decrement:(stat)=>{stat.value--},
        addbtn:(state,action)=>{state.value += Number(action.payload)},
        subbtn:(state,action)=>{state.value -= Number(action.payload)},
        hi:(state)=>{
            return console.log(state.privecy = !state.privecy);
    }
}
})
export const {incerement,decrement,addbtn,subbtn,hi}=CounterSlice.actions;

export default CounterSlice.reducer;