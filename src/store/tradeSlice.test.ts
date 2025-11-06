import tradeReducer, { addTrade, updateTrade, deleteTrade, startFetchingTrades } from './tradeSlice'
import { Trade, TradeState } from '../types/trade.types';
import { timestamp } from 'rxjs';

describe('tradeSlice', ()=>{

    const initialState:TradeState = {
        trades:{},
        loading:false,
        error:null
    };

    const mockTrade:Trade = {
        id:'test-1',
        symbol:'AAPL',
        price:150.0,
        quantity:100,
        side:'BUY',
        timestamp:Date.now(),
        trader:'Madan'
    }

    test('testing startFetchingTrades', ()=>{

        const action = startFetchingTrades();
        const newState = tradeReducer(initialState, action);

        expect(newState.loading).toBe(true);
        expect(newState.error).toBe(null);

    });

    test('testing addTrade', ()=>{
        const action = addTrade(mockTrade);
        const newState = tradeReducer(initialState,action);

        expect(newState.trades[mockTrade.id]).toEqual(mockTrade);
        expect(newState.loading).toBe(false);
        expect(newState.error).toBe(null);
    });

    test('testing updateTrade',()=>{
        const stateWithTrade:TradeState = {
            ...initialState,
            trades:{
                [mockTrade.id]:mockTrade
            }
        };
        const updatedTrade:Trade = {
            ...mockTrade,
            price:155.0,
            quantity:150,
            timestamp:Date.now(),
            trader:'Madan'
        };

        const action = updateTrade(updatedTrade);
        const newState = tradeReducer(stateWithTrade,action);

        expect(newState.trades[mockTrade.id].price).toBe(155.0);
        expect(newState.trades[mockTrade.id].quantity).toBe(150);
        expect(newState.loading).toBe(false);
        expect(newState.error).toBe(null);
    });

    test('testing updateTrade for non-existent trade',()=>{
        const stateWithTrade:TradeState = {
            ...initialState,
            trades:{
                [mockTrade.id]:mockTrade
            }
        };
        const newMockTrade:Trade = {
            id:'test-2',
            symbol:'GOOGL',
            price:2800.0,
            quantity:50,
            side:'SELL',
            timestamp:Date.now(),
            trader:'Harini'
        };

        const action = updateTrade(newMockTrade);
        const newState = tradeReducer(stateWithTrade,action);

        expect(newState.trades[newMockTrade.id]).toEqual(newMockTrade);
        expect(newState.loading).toBe(false);
    });

    test('testing deleteTrade',()=>{
        const newMockTrade:Trade = {
            id:'test-2',
            symbol:'GOOGL',
            price:2800.0,
            quantity:50,
            side:'SELL',
            timestamp:Date.now(),
            trader:'Harini'
        };

        const stateWithTrades:TradeState = {
            ...initialState,
            trades:{
                [mockTrade.id]:mockTrade,
                [newMockTrade.id]:newMockTrade
            }
        };
        
        const action = deleteTrade({id:mockTrade.id});
        const newState = tradeReducer(stateWithTrades,action);

        expect(newState.trades[mockTrade.id]).toBeUndefined();
        expect(newState.trades[newMockTrade.id]).toBeDefined();
        expect(Object.keys(newState.trades)).toHaveLength(1);

    });
});
