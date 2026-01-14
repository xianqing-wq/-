import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Calendar, ChevronDown, TrendingUp, TrendingDown, Utensils, Bus, Gamepad2, Sparkles, CheckCircle2 } from 'lucide-react';
import { AreaChart, Area, XAxis, Tooltip, ResponsiveContainer } from 'recharts';

const data = [
  { name: '1', income: 4000, expense: 2400 },
  { name: '5', income: 3000, expense: 1398 },
  { name: '10', income: 2000, expense: 9800 },
  { name: '15', income: 2780, expense: 3908 },
  { name: '20', income: 1890, expense: 4800 },
  { name: '25', income: 2390, expense: 3800 },
  { name: '30', income: 3490, expense: 4300 },
];

export const Insights: React.FC = () => {
    const navigate = useNavigate();

    return (
        <div className="flex flex-col min-h-screen bg-background-light dark:bg-background-dark pb-6">
            {/* Header */}
            <header className="flex items-center justify-between p-5 pb-2 sticky top-0 z-10 bg-background-light/95 dark:bg-background-dark/95 backdrop-blur-sm">
                <div className="flex items-center gap-3">
                    <button onClick={() => navigate(-1)} className="p-2 -ml-2 rounded-full hover:bg-black/5 dark:hover:bg-white/10 transition-colors">
                        <ArrowLeft className="text-slate-900 dark:text-white" size={24} />
                    </button>
                    <h1 className="text-xl font-bold tracking-tight text-slate-900 dark:text-white">财务分析</h1>
                </div>
                <button className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-white dark:bg-zinc-800 border border-slate-200 dark:border-slate-700 shadow-sm text-sm font-semibold text-slate-700 dark:text-slate-200">
                    <Calendar size={16} />
                    <span>2023年10月</span>
                </button>
            </header>

            {/* Filters */}
            <div className="w-full overflow-x-auto no-scrollbar px-5 py-2">
                <div className="flex gap-3 min-w-max">
                    <button className="flex items-center gap-2 px-4 py-2 rounded-full bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-sm font-semibold shadow-md">
                        本月
                    </button>
                    <button className="flex items-center gap-2 px-4 py-2 rounded-full bg-white dark:bg-zinc-800 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 text-sm font-medium">
                        分类 <ChevronDown size={14} />
                    </button>
                    <button className="flex items-center gap-2 px-4 py-2 rounded-full bg-white dark:bg-zinc-800 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 text-sm font-medium">
                        对比
                    </button>
                </div>
            </div>

            {/* Key Metrics */}
            <section className="grid grid-cols-3 gap-3 px-5 py-4">
                {/* Income */}
                <div className="bg-white dark:bg-zinc-800 rounded-xl p-4 shadow-soft border border-slate-100 dark:border-slate-800 flex flex-col justify-between h-28 relative overflow-hidden group">
                    <div className="absolute top-0 right-0 p-2 opacity-10 group-hover:opacity-20 transition-opacity">
                        <TrendingUp size={40} className="text-income" />
                    </div>
                    <p className="text-slate-500 dark:text-slate-400 text-xs font-semibold uppercase tracking-wider">收入</p>
                    <div>
                        <p className="text-income text-lg font-extrabold">¥8,450</p>
                        <p className="text-income text-[10px] font-bold bg-income/10 inline-block px-1.5 py-0.5 rounded">+12%</p>
                    </div>
                </div>
                 {/* Expense */}
                 <div className="bg-white dark:bg-zinc-800 rounded-xl p-4 shadow-soft border border-slate-100 dark:border-slate-800 flex flex-col justify-between h-28 relative overflow-hidden group">
                    <div className="absolute top-0 right-0 p-2 opacity-10 group-hover:opacity-20 transition-opacity">
                        <TrendingDown size={40} className="text-expense" />
                    </div>
                    <p className="text-slate-500 dark:text-slate-400 text-xs font-semibold uppercase tracking-wider">支出</p>
                    <div>
                        <p className="text-expense text-lg font-extrabold">¥5,200</p>
                        <p className="text-expense text-[10px] font-bold bg-expense/10 inline-block px-1.5 py-0.5 rounded">+5%</p>
                    </div>
                </div>
                 {/* Net */}
                 <div className="bg-white dark:bg-zinc-800 rounded-xl p-4 shadow-soft border border-slate-100 dark:border-slate-800 flex flex-col justify-between h-28 relative overflow-hidden">
                    <p className="text-slate-500 dark:text-slate-400 text-xs font-semibold uppercase tracking-wider">净收入</p>
                    <div>
                        <p className="text-slate-900 dark:text-white text-lg font-extrabold">¥3,250</p>
                        <p className="text-slate-400 dark:text-slate-500 text-[10px]">已存</p>
                    </div>
                </div>
            </section>

            {/* Chart */}
            <section className="px-5 py-2">
                <div className="bg-white dark:bg-zinc-800 rounded-2xl p-6 shadow-soft border border-slate-100 dark:border-slate-800">
                    <div className="flex justify-between items-start mb-6">
                        <div>
                            <h3 className="text-base font-bold text-slate-900 dark:text-white mb-1">收支趋势</h3>
                            <p className="text-xs text-slate-500 dark:text-slate-400">10月1日 - 10月31日 • 日均</p>
                        </div>
                        <div className="flex gap-3">
                            <div className="flex items-center gap-1.5">
                                <div className="w-2 h-2 rounded-full bg-income"></div>
                                <span className="text-[10px] font-medium text-slate-500 dark:text-slate-400">入</span>
                            </div>
                            <div className="flex items-center gap-1.5">
                                <div className="w-2 h-2 rounded-full bg-expense"></div>
                                <span className="text-[10px] font-medium text-slate-500 dark:text-slate-400">出</span>
                            </div>
                        </div>
                    </div>
                    
                    <div className="h-48 w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={data}>
                                <defs>
                                    <linearGradient id="colorIncome" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#66CC99" stopOpacity={0.2}/>
                                        <stop offset="95%" stopColor="#66CC99" stopOpacity={0}/>
                                    </linearGradient>
                                    <linearGradient id="colorExpense" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#FF9966" stopOpacity={0.2}/>
                                        <stop offset="95%" stopColor="#FF9966" stopOpacity={0}/>
                                    </linearGradient>
                                </defs>
                                <Tooltip 
                                    contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                                    itemStyle={{ fontSize: '12px', fontWeight: 'bold' }}
                                />
                                <Area type="monotone" dataKey="income" stroke="#66CC99" fillOpacity={1} fill="url(#colorIncome)" strokeWidth={3} />
                                <Area type="monotone" dataKey="expense" stroke="#FF9966" fillOpacity={1} fill="url(#colorExpense)" strokeWidth={3} />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                    <div className="flex justify-between mt-2 px-1 text-[10px] text-slate-400 font-medium">
                        <span>1</span><span>5</span><span>10</span><span>15</span><span>20</span><span>25</span><span>30</span>
                    </div>
                </div>
            </section>

             {/* Categories */}
             <section className="px-5 py-2">
                <div className="bg-white dark:bg-zinc-800 rounded-2xl p-6 shadow-soft border border-slate-100 dark:border-slate-800">
                    <div className="flex justify-between items-center mb-5">
                        <h3 className="text-base font-bold text-slate-900 dark:text-white">支出分类</h3>
                        <button className="text-primary text-xs font-bold hover:underline">查看全部</button>
                    </div>
                    <div className="flex flex-col gap-5">
                        {/* Item 1 */}
                        <div className="group cursor-pointer">
                            <div className="flex justify-between text-sm mb-1.5">
                                <div className="flex items-center gap-2">
                                    <div className="w-6 h-6 rounded bg-orange-100 dark:bg-orange-900/30 flex items-center justify-center text-orange-500">
                                        <Utensils size={14} />
                                    </div>
                                    <span className="font-semibold text-slate-700 dark:text-slate-200">餐饮</span>
                                </div>
                                <span className="font-bold text-slate-900 dark:text-white">¥2,080</span>
                            </div>
                            <div className="w-full bg-slate-100 dark:bg-slate-700 rounded-full h-2 overflow-hidden">
                                <div className="bg-expense h-2 rounded-full w-[40%] group-hover:bg-orange-500 transition-all"></div>
                            </div>
                        </div>
                         {/* Item 2 */}
                         <div className="group cursor-pointer">
                            <div className="flex justify-between text-sm mb-1.5">
                                <div className="flex items-center gap-2">
                                    <div className="w-6 h-6 rounded bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center text-blue-500">
                                        <Bus size={14} />
                                    </div>
                                    <span className="font-semibold text-slate-700 dark:text-slate-200">交通</span>
                                </div>
                                <span className="font-bold text-slate-900 dark:text-white">¥1,040</span>
                            </div>
                            <div className="w-full bg-slate-100 dark:bg-slate-700 rounded-full h-2 overflow-hidden">
                                <div className="bg-primary h-2 rounded-full w-[20%] group-hover:bg-blue-600 transition-all"></div>
                            </div>
                        </div>
                        {/* Item 3 */}
                        <div className="group cursor-pointer">
                            <div className="flex justify-between text-sm mb-1.5">
                                <div className="flex items-center gap-2">
                                    <div className="w-6 h-6 rounded bg-purple-100 dark:bg-purple-900/30 flex items-center justify-center text-purple-500">
                                        <Gamepad2 size={14} />
                                    </div>
                                    <span className="font-semibold text-slate-700 dark:text-slate-200">娱乐</span>
                                </div>
                                <span className="font-bold text-slate-900 dark:text-white">¥780</span>
                            </div>
                            <div className="w-full bg-slate-100 dark:bg-slate-700 rounded-full h-2 overflow-hidden">
                                <div className="bg-purple-500 h-2 rounded-full w-[15%] group-hover:bg-purple-600 transition-all"></div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* AI Optimization Card */}
            <section className="px-5 py-4">
                <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-white to-blue-50 dark:from-zinc-800 dark:to-slate-800 border border-blue-100 dark:border-slate-700 shadow-glow p-5">
                    <div className="absolute -right-10 -top-10 w-32 h-32 bg-primary/10 rounded-full blur-2xl pointer-events-none"></div>
                    <div className="flex items-start gap-3 relative z-10">
                        <div className="shrink-0 w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-blue-600 flex items-center justify-center text-white shadow-lg shadow-blue-500/30">
                            <Sparkles size={20} />
                        </div>
                        <div className="flex-1">
                            <h4 className="text-slate-900 dark:text-white font-bold text-lg leading-tight mb-1">智能预算优化</h4>
                            <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed mb-4">
                                基于你的消费习惯，你的餐饮支出比同类用户高出 <span className="text-expense font-bold">20%</span>。建议将餐饮预算设定为 <span className="font-bold">¥1500</span>。
                            </p>
                            <button className="w-full bg-slate-900 dark:bg-white text-white dark:text-slate-900 h-10 rounded-lg text-sm font-bold shadow-lg hover:shadow-xl transition-all active:scale-[0.98] flex items-center justify-center gap-2">
                                设定餐饮预算: ¥1500
                                <CheckCircle2 size={16} />
                            </button>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};