import {configureStore} from '@reduxjs/toolkit';
import counterReducer from '../components/CountSlicer'

export const store=configureStore({
    reducer:{counter:counterReducer}
})

