import { configureStore } from "@reduxjs/toolkit";
import { createEpicMiddleware } from "redux-observable";
import tradeReducer from "./tradeSlice";
import { rootEpic } from "./tradeEpics";

const epicMiddleware = createEpicMiddleware();

export const store = configureStore({
    reducer:{
        trades:tradeReducer,
    },
    middleware:(getDefaultMiddleware) => 
        getDefaultMiddleware({
            serializableCheck:false
        }).concat(epicMiddleware),
});

epicMiddleware.run(rootEpic);

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;