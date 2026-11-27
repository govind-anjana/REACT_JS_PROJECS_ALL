import { createSlice } from "@reduxjs/toolkit";
import Data from "../Component/Data";
const CounterSlice = createSlice({
  name: "card",
  initialState: {
      card: [],
        items:Data,
},
reducers: {
    additem:(state,action)=>{
            const find=state.card.findIndex((item)=>item.id===action.payload.id)
            if(find>=0){
                state.card[find].qnty= state.card[find].qnty+1;                  
            } 
            else{
                state.card.push(action.payload);
            }
        },
        removeitem: (state, action) => { 
            const item=state.card.filter((i)=>i.id !== action.payload);
            state.card=item;
        },
        increment:(state,action)=>{
            const find=state.card.findIndex((item)=>item.id===action.payload.id)
            if(find>=0){
                state.card[find].qnty= state.card[find].qnty+1;
                     
        }
    },
    decrement:(state,action)=>{
            const find=state.card.findIndex((item)=>item.id===action.payload.id)
            if(find>=0){
                
                state.card[find].qnty= state.card[find].qnty-1;
                
                // console.log("yes");         
        }
    },
}}
)
export const { additem, removeitem,increment,decrement } = CounterSlice.actions;

export default CounterSlice.reducer;
