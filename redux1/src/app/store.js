import {configureStore} from '@reduxjs/toolkit';
import  cardSlice  from '../feature/CreateStorejs';
export const store=configureStore({
        reducer:{
            card:cardSlice
        }
})