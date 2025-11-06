export interface Trade {
    id:string;
    symbol:string;
    price:number;
    quantity:number;
    side:'BUY' | 'SELL';
    timestamp:number;
    trader:string;
}

export interface TradeState{
    trades:Record<string,Trade>;
    loading:boolean;
    error:string|null;
}