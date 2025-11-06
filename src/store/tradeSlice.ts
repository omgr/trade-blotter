import {createSlice, PayloadAction} from '@reduxjs/toolkit';
import {Trade, TradeState} from '../types/trade.types';

const initialState:TradeState = {
    trades:{},
    loading:false,
    error:null
};

const tradeSlice = createSlice({
    name: 'trades',
    initialState,
    reducers:{
        startFetchingTrades:(state)=>{
            state.loading = true;
            state.error = null;
        },
        addTrade:(state,action:PayloadAction<Trade>)=>{
            state.trades[action.payload.id] = action.payload;
            state.loading = false;
        },
        updateTrade:(state,action:PayloadAction<Trade>)=>{
            if(state.trades[action.payload.id]){
                state.trades[action.payload.id] = action.payload;
            }
            else{
                state.trades[action.payload.id] = action.payload;
            }
            state.loading = false;

        },
        deleteTrade:(state,action:PayloadAction<{id:string}>)=>{
            delete state.trades[action.payload.id];
        },
        setError:(state,action:PayloadAction<string>)=>{
            state.loading = false;
            state.error = action.payload;
        }
    }
});

export const {startFetchingTrades,addTrade,updateTrade,deleteTrade,setError} = tradeSlice.actions;

export default tradeSlice.reducer;