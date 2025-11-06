import React, {PropsWithChildren} from 'react';
import {render} from '@testing-library/react';
import {configureStore} from '@reduxjs/toolkit';
import {Provider} from 'react-redux';
import tradeReducer from './store/tradeSlice';
import type { RootState,store } from './store/store';

interface ExtendedRenderOptions {
    preloadedState?: RootState;
    store?: typeof store;
    [key:string]:any;
}

export function renderWithProviders(
    ui:React.ReactElement,
    {
        preloadedState,
        store = configureStore({
            reducer:{
                trades:tradeReducer,
            },
            preloadedState,
        }),
        ...renderOptions
    }:ExtendedRenderOptions = {}
){
    function Wrapper({children}:PropsWithChildren<{}>){
        return (
            <Provider store={store}>
                {children}
            </Provider>
        )
        
    }
    return {store,...render(ui, {wrapper:Wrapper,...renderOptions})};
}

export * from '@testing-library/react';