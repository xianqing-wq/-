export interface Transaction {
    id: string;
    title: string;
    category: string;
    amount: number;
    type: 'income' | 'expense';
    date: string; // ISO date string or formatted string
    icon: string;
}

export interface SpendingCategory {
    id: string;
    name: string;
    amount: number;
    totalBudget: number;
    icon: string;
    color: string;
}

export enum Tab {
    Home = 'home',
    Wallet = 'wallet',
    Insights = 'insights',
    Profile = 'profile'
}

export interface ChartDataPoint {
    day: number;
    income: number;
    expense: number;
}
