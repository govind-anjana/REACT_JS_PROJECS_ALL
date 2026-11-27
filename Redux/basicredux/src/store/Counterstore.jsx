import {configureStore} from '@reduxjs/toolkit'
import sstore from './CounterSlice';
const Counterstore=configureStore({
    reducer:sstore
})
export default Counterstore