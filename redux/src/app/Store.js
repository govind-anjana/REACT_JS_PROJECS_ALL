import {configureStore} from '@reduxjs/toolkit'
import countereducer from '../feature/counter/CounterSlice'
export const store=configureStore({
    reducer:{
            go:countereducer,
    },
})