import { act, screen } from '@testing-library/react';
import { renderWithProviders } from '../test-utils';
// import { Provider } from 'react-redux';
// import { configureStore } from '@reduxjs/toolkit';
import { TradeTable } from './TradeTable';
import { addTrade } from '../store/tradeSlice';
import { Trade } from '../types/trade.types';

describe('TradeTable', ()=>{
    // const mockStore = configureStore({
    //     reducer:{
    //         trades:tradeReducer,
    //     },
    // });

    const mockTrade = {
        'test-1':{
        id:'test-1',
        symbol:'AAPL',
        price:150.0,
        quantity:100,
        side:'BUY',
        timestamp:Date.now(),
        trader:'Madan'
        },
        'test-2':{
            id:'test-2',
            symbol:'GOOGL',
            price:150.0,
            quantity:100,
            side:'SELL',
            timestamp:Date.now(),
            trader:'Harini'
        }
    } satisfies Record<string,Trade>;

    const preloadedState = {
        trades:mockTrade,
    };

    test('testing trade blotter rendering',()=>{
       renderWithProviders(<TradeTable />, {...preloadedState});

        expect(screen.getByRole('heading' , {name :'Trade Blotter'})).toBeInTheDocument();

    });

    test('testing trades are displayed when a new trade is added',()=>{
        const {store} =renderWithProviders(<TradeTable />, {...preloadedState});
        
        act(()=>{
            store.dispatch(addTrade(mockTrade['test-1'] as Trade));
        });
        
        expect(screen.getByText(mockTrade['test-1'].symbol)).toBeInTheDocument();
        expect(screen.getByText(mockTrade['test-1'].price.toFixed(2))).toBeInTheDocument();
        expect(screen.getByText(mockTrade['test-1'].quantity.toLocaleString())).toBeInTheDocument();
        expect(screen.getByText(mockTrade['test-1'].trader)).toBeInTheDocument();
        expect(screen.getByText(new Date(mockTrade['test-1'].timestamp).toLocaleTimeString())).toBeInTheDocument();
    });
});