import { createSlice } from "@reduxjs/toolkit";
import productData from '../Data'
// alert("");
// const initialState={
//     card:[],
//     totalQuntity:0,
//     item:productData,
//     totalPrice:0,
// }
export const cardSlice=createSlice({
    name:'card',
    initialState:{ card:[],
        // totalQuntity:0,
        item:productData,},
    reducers:{
        addCart:(state,action)=>{
            const find=state.card.findIndex((item)=>item.id===action.payload.id)
            if(find>=0){
                state.card[find].qnty +=1;                  
            }else{
            const go={...action.payload,qnty:1}         
            state.card=[...state.card,go]
            }
        },
        removecard:(state,action)=>
           {
             const data=state.card.filter((elem)=>elem.id !==action.payload);
             state.card=data;                 
    },
    removeitem:(state,action)=>{
        const items=state.card.findIndex((item)=>item.id===action.payload.id)
        if(state.card[items].qnty >=1){
            state.card[items].qnty -=1
        }
    }
},
})
export const {addCart,getCartTotal,removecard,removeitem}=cardSlice.actions
export default cardSlice.reducer