import { configureStore } from '@reduxjs/toolkit'
import reducer from '../reducers/reducer'


const store = configureStore({
    reducer: {
        bugs: reducer,
    },
});

export default store;
