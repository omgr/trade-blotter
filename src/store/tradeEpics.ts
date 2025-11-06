import { Epic, ofType } from "redux-observable";
import { map,switchMap,takeUntil, repeat} from "rxjs/operators";
import { addTrade, startFetchingTrades } from "./tradeSlice";
import { Trade } from "../types/trade.types";
import { interval } from "rxjs";

export type TradeSides = 'BUY' | 'SELL';

const generateRandomTrade = ():Trade => {
    const symbols = ['AAPL', 'GOOGL', 'MSFT', 'AMZN', 'TSLA'];
    const traders = ['John', 'Sarah', 'Mike', 'Emma', 'David'];
    const sides:TradeSides[] = ['BUY', 'SELL'];

    return {
        id: `trade-${Date.now()}-${Math.random().toString(36)}`,
        symbol: symbols[Math.floor(Math.random() * symbols.length)],
        price: Math.random() * 1000 + 100,
        quantity: Math.floor(Math.random() * 100) + 1,
        side:sides[Math.floor(Math.random() * sides.length)],
        timestamp: Date.now(),
        trader:traders[Math.floor(Math.random() * traders.length)]
    }

};

const fetchTradesEpic:Epic = (action$) => action$.pipe(
    ofType(startFetchingTrades.type),
    switchMap(() => interval(2000).pipe(
        map(() => generateRandomTrade()),
        map((trade) => addTrade(trade))
        // takeUntil(action$.pipe(ofType(stopFetchingTrades.type)))
    )),
    repeat()
);

export const rootEpic = fetchTradesEpic;