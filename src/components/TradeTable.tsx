import React, { useEffect, useState } from 'react';
import { shallowEqual,useSelector, useDispatch } from 'react-redux';
import { RootState } from '../store/store';
import { startFetchingTrades } from '../store/tradeSlice';
import { Trade } from '../types/trade.types';

export const TradeTable: React.FC = () => {
    const dispatch = useDispatch();
    const trades = useSelector((state: RootState) =>state.trades.trades,shallowEqual);
    const [newTradeIds, setNewTradeIds] = useState<Set<string>>(new Set());

    useEffect(() => {
        dispatch(startFetchingTrades());
    }, [dispatch]);

    useEffect(() => {
        const interval = setInterval(() => {
            const newTrades = Object.values(trades).filter((trade) => !newTradeIds.has(trade.id));
            setNewTradeIds(new Set(newTrades.map((trade) => trade.id)));
        }, 5000);
        return () => clearInterval(interval);
    }, [trades, newTradeIds]);

    const tradesArray = Object.values(trades);

    return (
        <div className="p-6">
            <h1 className="text-3xl font-bold mb-6">Trade Blotter</h1>
            <div className="overflow-x-auto">
                <table className="min-w-full bg-white border border-gray-300">
                    <thead>
                        <tr className="bg-gray-800 text-white">
                            <th className="py-3 px-4 text-left">Symbol</th>
                            <th className="py-3 px-4 text-left">Side</th>
                            <th className="py-3 px-4 text-right">Price</th>
                            <th className="py-3 px-4 text-right">Quantity</th>
                            <th className="py-3 px-4 text-left">Trader</th>
                            <th className="py-3 px-4 text-left">Time</th>
                        </tr>
                    </thead>
                    <tbody>
                        {tradesArray.map((trade) => {
                            const isNew = newTradeIds.has(trade.id);
                            const isBuy = trade.side === 'BUY';
                        
                            return (
                                <tr key={trade.id} className={
                                    `border-b border-gray-200 
                                    hover:bg-gray-50 
                                    ${isNew ? 'bg-yellow-100 font-bold' : ''}`}>
                                    <td className="py-2 px-4">{trade.symbol}</td>
                                    <td className="py-2 px-4">
                                        <span className={
                                            `px-2 py-1 rounded 
                                            text-sm font-semibold 
                                            ${isBuy ? 'bg-green-100' : 'bg-red-100'}`}>
                                                {trade.side}
                                        </span>
                                    </td>
                                    <td className="py-2 px-4 text-right font-mono">
                                        {trade.price.toFixed(2)}
                                    </td>
                                    <td className="py-2 px-4 text-right">
                                        {trade.quantity.toLocaleString()}
                                    </td>
                                    <td className="py-2 px-4">{trade.trader}</td>
                                    <td className="py-2 px-4 font-mono text-sm">
                                            {new Date(trade.timestamp).toLocaleTimeString()}
                                    </td>
                                </tr>
                            )
                        })}
                        {tradesArray.length === 0 && (
                            <tr>
                                <td colSpan={6} className="py-8 text-center text-gray-500">
                                    Waiting for trades...
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
            <div className="mt-4 text-gray-600">
                Total Trades: {tradesArray.length}
            </div>
        </div>
    );
}