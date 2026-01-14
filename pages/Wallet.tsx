import React, { useState, useRef, useEffect } from 'react';
import { Plus, CreditCard, MoreHorizontal, Wallet as WalletIcon, ArrowUpRight, ArrowDownLeft, Send, TrendingUp, Edit2, Trash2, RefreshCw, ArrowDown } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

// Account Data Definition
interface Account {
    id: string;
    type: 'visa' | 'savings' | 'cash';
    name: string;
    subtext: string;
    balance: number; // Changed to number for easier calculation
    theme: 'blue' | 'purple' | 'emerald';
}

const initialAccounts: Account[] = [
    { id: '1', type: 'visa', name: 'Visa 借记卡', subtext: '**** 4532', balance: 4250.50, theme: 'blue' },
    { id: '2', type: 'savings', name: '储蓄账户', subtext: 'Chase Bank', balance: 8200.00, theme: 'purple' },
    { id: '3', type: 'cash', name: '现金', subtext: '钱包', balance: 320.00, theme: 'emerald' },
];

const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('zh-CN', { style: 'currency', currency: 'CNY' }).format(amount);
};

const AnimatedBalance: React.FC<{ value: number; className?: string }> = ({ value, className = "" }) => {
    const [isChanged, setIsChanged] = useState(false);
    const prevValue = useRef(value);
    const isMounting = useRef(true);

    useEffect(() => {
        if (isMounting.current) {
            isMounting.current = false;
            return;
        }
        if (value !== prevValue.current) {
            setIsChanged(true);
            const timer = setTimeout(() => setIsChanged(false), 500);
            prevValue.current = value;
            return () => clearTimeout(timer);
        }
    }, [value]);

    return (
        <span className={`inline-block transition-all duration-500 ${isChanged ? 'scale-110 text-emerald-500 dark:text-emerald-400' : ''} ${className}`}>
            {formatCurrency(value)}
        </span>
    );
};

const SwipeableAccountItem: React.FC<{ account: Account }> = ({ account }) => {
    const [offset, setOffset] = useState(0);
    const [isDragging, setIsDragging] = useState(false);
    const startX = useRef(0);
    const currentOffset = useRef(0);
    const itemRef = useRef<HTMLDivElement>(null);

    // Helper to get theme-based classes
    const getThemeClasses = (theme: string) => {
        switch (theme) {
            case 'blue':
                return {
                    iconBg: 'bg-blue-50 dark:bg-blue-900/20',
                    iconColor: 'text-blue-600 dark:text-blue-400',
                    hoverBorder: 'hover:border-blue-200 dark:hover:border-blue-800',
                    groupHoverText: 'group-hover:text-blue-600 dark:group-hover:text-blue-400'
                };
            case 'purple':
                return {
                    iconBg: 'bg-purple-50 dark:bg-purple-900/20',
                    iconColor: 'text-purple-600 dark:text-purple-400',
                    hoverBorder: 'hover:border-purple-200 dark:hover:border-purple-800',
                    groupHoverText: 'group-hover:text-purple-600 dark:group-hover:text-purple-400'
                };
            case 'emerald':
                return {
                    iconBg: 'bg-emerald-50 dark:bg-emerald-900/20',
                    iconColor: 'text-emerald-600 dark:text-emerald-400',
                    hoverBorder: 'hover:border-emerald-200 dark:hover:border-emerald-800',
                    groupHoverText: 'group-hover:text-emerald-600 dark:group-hover:text-emerald-400'
                };
            default:
                return {
                    iconBg: 'bg-slate-50',
                    iconColor: 'text-slate-600',
                    hoverBorder: 'hover:border-slate-200',
                    groupHoverText: 'group-hover:text-slate-600'
                };
        }
    };

    const themeClasses = getThemeClasses(account.theme);

    const handleTouchStart = (e: React.TouchEvent) => {
        startX.current = e.touches[0].clientX;
        currentOffset.current = offset;
        setIsDragging(true);
    };

    const handleTouchMove = (e: React.TouchEvent) => {
        const touchX = e.touches[0].clientX;
        const diff = touchX - startX.current;
        // Limit swipe range: max 0 (closed), min -140 (fully open for 2 buttons)
        const newOffset = Math.min(0, Math.max(-140, currentOffset.current + diff));
        setOffset(newOffset);
    };

    const handleTouchEnd = () => {
        setIsDragging(false);
        // Snap logic
        if (offset < -70) {
            setOffset(-140); // Snap open
        } else {
            setOffset(0); // Snap close
        }
    };

    const renderIcon = () => {
        if (account.type === 'visa') return <CreditCard size={22} />;
        if (account.type === 'savings') return <WalletIcon size={22} />;
        return <span className="font-bold text-xl">¥</span>;
    };

    return (
        <div className="relative overflow-hidden rounded-2xl h-[88px]">
            {/* Background Actions */}
            <div className="absolute inset-y-0 right-0 flex w-[140px]">
                <button 
                    className="flex-1 bg-blue-500 text-white flex flex-col items-center justify-center gap-1 active:bg-blue-600 transition-colors"
                    onClick={() => { console.log('Edit', account.id); setOffset(0); }}
                >
                    <Edit2 size={20} />
                    <span className="text-[10px] font-bold">编辑</span>
                </button>
                <button 
                    className="flex-1 bg-red-500 text-white flex flex-col items-center justify-center gap-1 active:bg-red-600 transition-colors"
                    onClick={() => { console.log('Delete', account.id); setOffset(0); }}
                >
                    <Trash2 size={20} />
                    <span className="text-[10px] font-bold">删除</span>
                </button>
            </div>

            {/* Foreground Content */}
            <div 
                ref={itemRef}
                className={`group relative flex items-center justify-between p-4 bg-white dark:bg-zinc-800 shadow-sm border border-slate-100 dark:border-zinc-700/50 ${themeClasses.hoverBorder} hover:shadow-md h-full w-full z-10 cursor-pointer`}
                style={{ 
                    transform: `translateX(${offset}px)`,
                    transition: isDragging ? 'none' : 'transform 0.3s cubic-bezier(0.2, 0.8, 0.2, 1)'
                }}
                onTouchStart={handleTouchStart}
                onTouchMove={handleTouchMove}
                onTouchEnd={handleTouchEnd}
            >
                <div className="flex items-center gap-4 pointer-events-none">
                    <div className={`w-12 h-12 rounded-2xl ${themeClasses.iconBg} flex items-center justify-center ${themeClasses.iconColor} group-hover:scale-110 transition-transform duration-300`}>
                        {renderIcon()}
                    </div>
                    <div>
                        <p className={`font-bold text-slate-900 dark:text-white ${themeClasses.groupHoverText} transition-colors`}>{account.name}</p>
                        <p className="text-xs font-medium text-slate-500 dark:text-slate-400 mt-0.5">{account.subtext}</p>
                    </div>
                </div>
                <div className="text-right pointer-events-none">
                    <AnimatedBalance value={account.balance} className="font-bold text-slate-900 dark:text-white block" />
                </div>
            </div>
        </div>
    );
};

export const Wallet: React.FC = () => {
    const navigate = useNavigate();
    const [accounts, setAccounts] = useState<Account[]>(initialAccounts);
    const [stats, setStats] = useState({ income: 8450.50, expense: 3240.20 });

    const totalBalance = accounts.reduce((acc, curr) => acc + curr.balance, 0);

    const handleRefresh = () => {
        setAccounts(prev => prev.map(acc => ({
            ...acc,
            balance: acc.balance + (Math.random() > 0.5 ? 100 : -50) * Math.random()
        })));
        setStats(prev => ({
            income: prev.income + (Math.random() * 500 * (Math.random() > 0.5 ? 1 : -1)),
            expense: prev.expense + (Math.random() * 300 * (Math.random() > 0.5 ? 1 : -1))
        }));
    };

    return (
        <div className="flex flex-col min-h-screen bg-background-light dark:bg-background-dark pb-6">
            <header className="flex items-center justify-between px-6 pt-12 pb-6 sticky top-0 bg-background-light/95 dark:bg-background-dark/95 backdrop-blur-sm z-10">
                <h1 className="text-2xl font-bold text-slate-900 dark:text-white">我的钱包</h1>
                <div className="flex gap-2">
                    <button 
                        onClick={handleRefresh}
                        className="p-2 bg-white dark:bg-zinc-800 rounded-full shadow-sm text-slate-600 dark:text-slate-300 hover:text-primary transition-colors border border-transparent hover:border-primary/20 active:scale-90"
                        title="Simulate Update"
                    >
                        <RefreshCw size={20} />
                    </button>
                    <button className="p-2 bg-white dark:bg-zinc-800 rounded-full shadow-sm text-slate-600 dark:text-slate-300 hover:text-primary transition-colors border border-transparent hover:border-primary/20">
                        <Plus size={24} />
                    </button>
                </div>
            </header>

            <main className="flex flex-col gap-8 px-6">
                {/* Total Balance */}
                <section className="flex flex-col items-center py-4 relative">
                    <div className="absolute inset-0 bg-gradient-to-r from-primary/5 via-purple-500/5 to-primary/5 blur-3xl -z-10 rounded-full"></div>
                    <span className="text-sm font-medium text-slate-500 dark:text-slate-400">总资产</span>
                    <h2 className="text-4xl font-extrabold text-slate-900 dark:text-white mt-2 tracking-tight">
                        <AnimatedBalance value={totalBalance} />
                    </h2>
                    
                    {/* Income/Expense Breakdown Widget */}
                    <div className="mt-6 w-full max-w-[340px] bg-white/60 dark:bg-zinc-800/60 backdrop-blur-md rounded-2xl p-4 shadow-sm border border-white/50 dark:border-zinc-700/50 flex items-center justify-between gap-5 relative overflow-hidden">
                        {/* Background sheen */}
                        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-white/20 to-transparent pointer-events-none"></div>

                        {/* Income Section */}
                        <div className="flex-1 flex flex-col gap-1.5 z-10">
                            <div className="flex items-center justify-between">
                                <span className="text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                                    <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]"></div>
                                    收入
                                </span>
                            </div>
                            <div className="text-lg font-bold text-slate-900 dark:text-white leading-none tracking-tight">
                                <AnimatedBalance value={stats.income} />
                            </div>
                            <div className="h-1.5 w-full bg-slate-200/50 dark:bg-zinc-700/50 rounded-full overflow-hidden mt-1">
                                <div className="h-full bg-emerald-500 rounded-full shadow-[0_0_10px_rgba(16,185,129,0.3)]" style={{ width: '100%' }}></div>
                            </div>
                        </div>

                        {/* Divider */}
                        <div className="w-px h-10 bg-gradient-to-b from-transparent via-slate-200 dark:via-zinc-700 to-transparent"></div>

                        {/* Expense Section */}
                        <div className="flex-1 flex flex-col gap-1.5 z-10">
                            <div className="flex items-center justify-between">
                                <span className="text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                                    <div className="w-1.5 h-1.5 rounded-full bg-orange-500 shadow-[0_0_8px_rgba(249,115,22,0.5)]"></div>
                                    支出
                                </span>
                            </div>
                            <div className="text-lg font-bold text-slate-900 dark:text-white leading-none tracking-tight">
                                <AnimatedBalance value={stats.expense} />
                            </div>
                            <div className="h-1.5 w-full bg-slate-200/50 dark:bg-zinc-700/50 rounded-full overflow-hidden mt-1">
                                <div 
                                    className="h-full bg-orange-500 rounded-full shadow-[0_0_10px_rgba(249,115,22,0.3)] transition-all duration-500 ease-out" 
                                    style={{ width: `${Math.min((stats.expense/stats.income)*100, 100)}%` }}
                                ></div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Cards Carousel */}
                <section className="w-full overflow-x-auto no-scrollbar pb-6 -mx-6 px-6">
                    <div className="flex gap-5 min-w-max pr-6">
                        {/* Card 1 */}
                        <div className="group w-72 h-44 rounded-[1.5rem] bg-gradient-to-br from-blue-600 to-indigo-700 p-6 flex flex-col justify-between shadow-lg shadow-blue-500/20 hover:shadow-blue-500/40 text-white relative overflow-hidden transform transition-all duration-300 hover:-translate-y-1 hover:scale-[1.02]">
                            {/* Decorative circles */}
                            <div className="absolute -right-12 -top-12 w-48 h-48 rounded-full bg-white/10 blur-3xl group-hover:bg-white/15 transition-colors duration-500"></div>
                            <div className="absolute -left-12 -bottom-12 w-32 h-32 rounded-full bg-blue-400/20 blur-2xl"></div>
                            
                            <div className="flex justify-between items-start relative z-10">
                                <div>
                                    <p className="text-xs font-medium text-blue-100">当前余额</p>
                                    <p className="text-2xl font-bold mt-1 tracking-wide">
                                        <AnimatedBalance value={accounts[0].balance} />
                                    </p>
                                </div>
                                <div className="p-2 bg-white/10 rounded-lg backdrop-blur-sm border border-white/10">
                                    <CreditCard className="text-white" size={20} />
                                </div>
                            </div>
                            <div className="relative z-10">
                                <p className="text-sm font-medium tracking-widest text-blue-50 mb-4">•••• •••• •••• 4532</p>
                                <div className="flex justify-between items-end">
                                    <p className="text-xs font-medium text-blue-100 uppercase">Alex Johnson</p>
                                    <p className="text-base font-bold italic text-white/90">VISA</p>
                                </div>
                            </div>
                        </div>

                        {/* Card 2 */}
                        <div className="group w-72 h-44 rounded-[1.5rem] bg-gradient-to-br from-slate-800 to-black dark:from-zinc-800 dark:to-zinc-950 p-6 flex flex-col justify-between shadow-lg shadow-slate-900/10 hover:shadow-slate-900/20 dark:shadow-black/40 text-white border border-slate-700/30 relative overflow-hidden transform transition-all duration-300 hover:-translate-y-1 hover:scale-[1.02]">
                             <div className="absolute -left-6 -bottom-6 w-32 h-32 rounded-full bg-purple-500/10 blur-2xl group-hover:bg-purple-500/20 transition-colors"></div>
                             <div className="absolute top-0 right-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10 mix-blend-overlay"></div>
                             
                            <div className="flex justify-between items-start relative z-10">
                                <div>
                                    <p className="text-xs font-medium text-slate-400">储蓄</p>
                                    <p className="text-2xl font-bold mt-1 tracking-wide">
                                        <AnimatedBalance value={accounts[1].balance} />
                                    </p>
                                </div>
                                <div className="p-2 bg-white/5 rounded-lg backdrop-blur-sm border border-white/5">
                                    <WalletIcon className="text-slate-200" size={20} />
                                </div>
                            </div>
                            <div className="relative z-10">
                                <p className="text-sm font-medium tracking-widest text-slate-400 mb-4">•••• •••• •••• 8821</p>
                                <div className="flex justify-between items-end">
                                    <p className="text-xs font-medium text-slate-500 uppercase">Alex Johnson</p>
                                    <div className="flex -space-x-2">
                                        <div className="w-6 h-6 rounded-full bg-red-500/80"></div>
                                        <div className="w-6 h-6 rounded-full bg-orange-500/80 mix-blend-screen"></div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Quick Actions */}
                <section className="grid grid-cols-4 gap-4 px-2">
                    {[
                        { icon: Send, label: '转账', color: 'text-blue-500' },
                        { icon: ArrowDownLeft, label: '收款', color: 'text-emerald-500' },
                        { icon: WalletIcon, label: '充值', color: 'text-purple-500' },
                        { icon: MoreHorizontal, label: '更多', color: 'text-slate-500' },
                    ].map((action, i) => (
                        <button key={i} className="flex flex-col items-center gap-3 group">
                            <div className={`w-14 h-14 rounded-2xl bg-white dark:bg-zinc-800 border border-slate-100 dark:border-zinc-700/50 flex items-center justify-center shadow-sm group-hover:shadow-md group-hover:scale-110 transition-all duration-300 group-hover:border-primary/20`}>
                                <action.icon size={24} strokeWidth={2} className={`${action.color} opacity-80 group-hover:opacity-100`} />
                            </div>
                            <span className="text-xs font-semibold text-slate-600 dark:text-slate-400 group-hover:text-primary transition-colors">{action.label}</span>
                        </button>
                    ))}
                </section>

                {/* Account List */}
                <section>
                    <div className="flex items-center justify-between mb-4 px-1">
                        <h3 className="text-lg font-bold text-slate-900 dark:text-white">所有账户</h3>
                        <button className="text-xs font-bold text-primary hover:text-primary-dark">管理</button>
                    </div>
                    <div className="flex flex-col gap-3">
                        {accounts.map(account => (
                            <SwipeableAccountItem key={account.id} account={account} />
                        ))}
                    </div>
                    <p className="text-center text-xs text-slate-400 mt-4">提示: 向左滑动列表项进行管理</p>
                </section>
            </main>
        </div>
    );
};