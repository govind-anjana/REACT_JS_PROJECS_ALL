import {configureStore} from '@reduxjs/toolkit'
import Cardreducer from '../feature/Storeslice'
export const store=configureStore({
    reducer:{
        card:Cardreducer 
    } 
})