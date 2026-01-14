import React from 'react';
import { ChevronDown, Mic, ScanLine, Plus, Sparkles, Coffee, Car, DollarSign } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export const Home: React.FC = () => {
    const navigate = useNavigate();

    return (
        <>
            {/* Top Header */}
            <header className="sticky top-0 z-20 flex items-center justify-between px-5 py-4 bg-background-light/90 dark:bg-background-dark/90 backdrop-blur-md">
                <div className="flex items-center">
                    <button className="group flex h-10 items-center justify-center gap-x-2 rounded-full bg-white dark:bg-zinc-800 border border-gray-200 dark:border-zinc-700 pl-4 pr-3 shadow-sm hover:border-primary transition-all">
                        <span className="text-sm font-bold text-gray-800 dark:text-gray-200">2023年 10月</span>
                        <ChevronDown size={16} className="text-gray-500 group-hover:text-primary" />
                    </button>
                </div>
                <button 
                    onClick={() => navigate('/profile')}
                    className="relative h-10 w-10 overflow-hidden rounded-full border-2 border-white dark:border-zinc-700 shadow-sm"
                >
                    <img 
                        alt="User profile" 
                        className="h-full w-full object-cover" 
                        src="https://picsum.photos/200/200" 
                    />
                    <div className="absolute right-0 top-0 h-2.5 w-2.5 rounded-full bg-red-500 ring-2 ring-white"></div>
                </button>
            </header>

            <main className="flex flex-col gap-6 px-5 pt-2">
                {/* Hero Chart Section */}
                <section className="relative overflow-hidden rounded-3xl bg-white dark:bg-zinc-800 shadow-soft p-6">
                    {/* Background decoration */}
                    <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-primary/5 dark:bg-primary/10 blur-3xl"></div>
                    <div className="absolute -left-10 bottom-0 h-32 w-32 rounded-full bg-purple-500/5 dark:bg-purple-500/10 blur-3xl"></div>
                    
                    <div className="relative z-10 flex flex-col items-center">
                        {/* Custom SVG Donut Chart */}
                        <div className="relative flex h-48 w-48 items-center justify-center">
                            <svg className="h-full w-full -rotate-90 transform" viewBox="0 0 36 36">
                                {/* Background Circle */}
                                <path 
                                    className="text-gray-100 dark:text-zinc-700" 
                                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" 
                                    fill="none" 
                                    stroke="currentColor" 
                                    strokeWidth="3.5" 
                                />
                                {/* Expense Segment (Orange) - 35% */}
                                <path 
                                    className="text-expense drop-shadow-md" 
                                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" 
                                    fill="none" 
                                    stroke="currentColor" 
                                    strokeDasharray="35, 100" 
                                    strokeLinecap="round" 
                                    strokeWidth="3.5" 
                                />
                                {/* Income Segment (Green) - ~60% offset */}
                                <path 
                                    className="text-income drop-shadow-md" 
                                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" 
                                    fill="none" 
                                    stroke="currentColor" 
                                    strokeDasharray="60, 100" 
                                    strokeDashoffset="-40" 
                                    strokeLinecap="round" 
                                    strokeWidth="3.5" 
                                />
                            </svg>
                            <div className="absolute flex flex-col items-center justify-center text-center">
                                <span className="text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wide">总余额</span>
                                <span className="font-display text-3xl font-extrabold text-gray-900 dark:text-white tracking-tight">¥2,450</span>
                            </div>
                        </div>

                        {/* Stats Grid */}
                        <div className="mt-6 grid w-full grid-cols-3 divide-x divide-gray-100 dark:divide-zinc-700">
                            <div className="flex flex-col items-center px-2">
                                <span className="mb-1 text-xs font-medium text-gray-500 dark:text-gray-400">收入</span>
                                <span className="text-sm font-bold text-gray-900 dark:text-white">¥5,000</span>
                                <div className="mt-1 h-1 w-8 rounded-full bg-income"></div>
                            </div>
                            <div className="flex flex-col items-center px-2">
                                <span className="mb-1 text-xs font-medium text-gray-500 dark:text-gray-400">支出</span>
                                <span className="text-sm font-bold text-gray-900 dark:text-white">¥2,550</span>
                                <div className="mt-1 h-1 w-8 rounded-full bg-expense"></div>
                            </div>
                            <div className="flex flex-col items-center px-2">
                                <span className="mb-1 text-xs font-medium text-gray-500 dark:text-gray-400">结余</span>
                                <span className="text-sm font-bold text-gray-900 dark:text-white">¥2,450</span>
                                <div className="mt-1 h-1 w-8 rounded-full bg-gray-200 dark:bg-zinc-600"></div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* AI Insight */}
                <section className="group relative flex items-start gap-4 overflow-hidden rounded-2xl bg-primary/10 dark:bg-primary/20 p-5 ring-1 ring-primary/20 dark:ring-primary/30 transition-all active:scale-[0.99] cursor-pointer" onClick={() => navigate('/insights')}>
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary text-white shadow-sm shadow-primary/30">
                        <Sparkles size={20} fill="currentColor" />
                    </div>
                    <div className="flex flex-col gap-1">
                        <h3 className="flex items-center text-sm font-bold text-primary dark:text-primary-dark">
                            AI 洞察
                        </h3>
                        <p className="text-sm leading-relaxed text-gray-700 dark:text-gray-200">
                            如果你周五自己做饭而不是点外卖，每月可以节省 <span className="font-bold">¥200</span>。
                        </p>
                    </div>
                    <div className="pointer-events-none absolute right-0 top-0 h-full w-24 bg-gradient-to-l from-white/20 to-transparent"></div>
                </section>

                {/* Quick Actions */}
                <section className="grid grid-cols-3 gap-4">
                    <button onClick={() => navigate('/entry')} className="flex flex-col items-center justify-center gap-3 rounded-2xl bg-white dark:bg-zinc-800 p-4 shadow-sm transition-all hover:-translate-y-1 hover:shadow-md active:translate-y-0 active:bg-gray-50 dark:active:bg-zinc-700">
                        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-purple-50 text-purple-600 dark:bg-purple-900/30 dark:text-purple-300">
                            <Mic size={24} />
                        </div>
                        <span className="text-xs font-semibold text-gray-700 dark:text-gray-300">语音</span>
                    </button>
                    <button onClick={() => navigate('/entry')} className="flex flex-col items-center justify-center gap-3 rounded-2xl bg-white dark:bg-zinc-800 p-4 shadow-sm transition-all hover:-translate-y-1 hover:shadow-md active:translate-y-0 active:bg-gray-50 dark:active:bg-zinc-700">
                        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-orange-50 text-orange-600 dark:bg-orange-900/30 dark:text-orange-300">
                            <ScanLine size={24} />
                        </div>
                        <span className="text-xs font-semibold text-gray-700 dark:text-gray-300">扫描</span>
                    </button>
                    <button 
                        onClick={() => navigate('/entry')}
                        className="flex flex-col items-center justify-center gap-3 rounded-2xl bg-primary p-4 shadow-lg shadow-primary/30 transition-all hover:-translate-y-1 hover:shadow-xl active:translate-y-0 active:brightness-90"
                    >
                        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white/20 text-white backdrop-blur-sm">
                            <Plus size={24} />
                        </div>
                        <span className="text-xs font-bold text-white">记一笔</span>
                    </button>
                </section>

                {/* Recent Activity */}
                <section className="flex flex-col gap-4 pb-4">
                    <div className="flex items-center justify-between">
                        <h2 className="text-lg font-bold text-gray-900 dark:text-white">近期动态</h2>
                        <button className="text-sm font-medium text-primary hover:text-primary-dark transition-colors">查看全部</button>
                    </div>
                    <div className="flex flex-col gap-3">
                        {/* Transaction Item 1 */}
                        <div className="flex items-center justify-between rounded-2xl bg-white dark:bg-zinc-800 p-4 shadow-sm transition-colors hover:bg-gray-50 dark:hover:bg-zinc-750">
                            <div className="flex items-center gap-4">
                                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-orange-50 dark:bg-orange-900/20 text-orange-500">
                                    <Coffee size={22} />
                                </div>
                                <div className="flex flex-col">
                                    <span className="text-base font-bold text-gray-900 dark:text-white">星巴克</span>
                                    <div className="flex items-center gap-2">
                                        <span className="rounded bg-gray-100 dark:bg-zinc-700 px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400">餐饮</span>
                                        <span className="h-1 w-1 rounded-full bg-gray-300"></span>
                                        <span className="text-xs text-gray-500 dark:text-gray-400">今天, 9:41 AM</span>
                                    </div>
                                </div>
                            </div>
                            <span className="font-display text-base font-bold text-expense">-¥35.50</span>
                        </div>
                         {/* Transaction Item 2 */}
                         <div className="flex items-center justify-between rounded-2xl bg-white dark:bg-zinc-800 p-4 shadow-sm transition-colors hover:bg-gray-50 dark:hover:bg-zinc-750">
                            <div className="flex items-center gap-4">
                                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-blue-50 dark:bg-blue-900/20 text-blue-500">
                                    <Car size={22} />
                                </div>
                                <div className="flex flex-col">
                                    <span className="text-base font-bold text-gray-900 dark:text-white">滴滴出行</span>
                                    <div className="flex items-center gap-2">
                                        <span className="rounded bg-gray-100 dark:bg-zinc-700 px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400">交通</span>
                                        <span className="h-1 w-1 rounded-full bg-gray-300"></span>
                                        <span className="text-xs text-gray-500 dark:text-gray-400">昨天</span>
                                    </div>
                                </div>
                            </div>
                            <span className="font-display text-base font-bold text-expense">-¥42.20</span>
                        </div>
                         {/* Transaction Item 3 */}
                         <div className="flex items-center justify-between rounded-2xl bg-white dark:bg-zinc-800 p-4 shadow-sm transition-colors hover:bg-gray-50 dark:hover:bg-zinc-750">
                            <div className="flex items-center gap-4">
                                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-emerald-50 dark:bg-emerald-900/20 text-income">
                                    <DollarSign size={22} />
                                </div>
                                <div className="flex flex-col">
                                    <span className="text-base font-bold text-gray-900 dark:text-white">兼职收入</span>
                                    <div className="flex items-center gap-2">
                                        <span className="rounded bg-gray-100 dark:bg-zinc-700 px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400">收入</span>
                                        <span className="h-1 w-1 rounded-full bg-gray-300"></span>
                                        <span className="text-xs text-gray-500 dark:text-gray-400">10月 20日</span>
                                    </div>
                                </div>
                            </div>
                            <span className="font-display text-base font-bold text-income">+¥1500.00</span>
                        </div>
                    </div>
                </section>
            </main>
        </>
    );
};