import {configureStore} from '@reduxjs/toolkit'
import counter from './Coslice';
const Counterstore=configureStore({
    reducer:{
        card:counter
    }
})
export default Counterstore