import React from 'react';
import { Edit2, Wallet, ChevronRight, LayoutGrid, Download, Sparkles, Info, LogOut } from 'lucide-react';

export const Profile: React.FC = () => {
    return (
        <div className="flex flex-col min-h-screen bg-background-light dark:bg-background-dark pb-6">
            {/* Header */}
            <header className="flex items-center justify-center pt-12 pb-6 px-4 z-10 sticky top-0 bg-background-light/95 dark:bg-background-dark/95 backdrop-blur-sm">
                <h1 className="text-slate-900 dark:text-white text-lg font-bold">个人中心</h1>
            </header>

            <main className="flex-1 flex flex-col gap-6 px-5 w-full">
                {/* Profile Card */}
                <section className="relative overflow-hidden bg-white dark:bg-zinc-800 rounded-2xl shadow-soft p-5 border border-slate-100 dark:border-zinc-700">
                    <div className="flex items-center gap-4">
                        <div className="relative group cursor-pointer">
                            <div className="h-16 w-16 rounded-full overflow-hidden border-2 border-slate-50 dark:border-zinc-700 shadow-sm">
                                <img src="https://picsum.photos/200/200" alt="Profile" className="w-full h-full object-cover" />
                            </div>
                            <div className="absolute bottom-0 right-0 bg-white dark:bg-zinc-700 rounded-full p-1 border border-slate-100 dark:border-zinc-600 shadow-sm">
                                <Edit2 size={12} className="text-primary" />
                            </div>
                        </div>
                        <div className="flex flex-col justify-center flex-1">
                            <h2 className="text-lg font-bold text-slate-900 dark:text-white">Alex Johnson</h2>
                            <div className="flex items-center gap-1.5 mt-1">
                                <Wallet size={14} className="text-slate-400" />
                                <p className="text-sm font-medium text-slate-500 dark:text-slate-400">默认: 主钱包</p>
                            </div>
                        </div>
                    </div>
                    {/* Divider */}
                    <div className="h-px w-full bg-slate-100 dark:bg-zinc-700 my-4"></div>
                    {/* Stats */}
                    <div className="flex items-center justify-between px-2">
                        <div className="flex flex-col gap-0.5">
                            <span className="text-2xl font-bold text-slate-900 dark:text-white leading-none">120</span>
                            <span className="text-xs font-medium text-slate-400 uppercase tracking-wide">记账天数</span>
                        </div>
                        <div className="w-px h-8 bg-slate-100 dark:bg-zinc-700 mx-4"></div>
                        <div className="flex flex-col gap-0.5">
                            <span className="text-2xl font-bold text-slate-900 dark:text-white leading-none">98%</span>
                            <span className="text-xs font-medium text-slate-400 uppercase tracking-wide">预算健康度</span>
                        </div>
                        <div className="flex-1"></div>
                    </div>
                </section>

                {/* Settings Group 1 */}
                <section className="flex flex-col bg-white dark:bg-zinc-800 rounded-2xl shadow-soft border border-slate-100 dark:border-zinc-700 divide-y divide-slate-50 dark:divide-zinc-700/50">
                    <button className="flex items-center gap-4 px-5 py-4 w-full text-left group hover:bg-slate-50 dark:hover:bg-zinc-700/50 transition-colors rounded-t-2xl">
                        <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-blue-50 dark:bg-primary/10 text-primary shrink-0 transition-transform group-hover:scale-110">
                            <Wallet size={20} />
                        </div>
                        <div className="flex-1">
                            <p className="text-[15px] font-medium text-slate-900 dark:text-white">预算设置</p>
                        </div>
                        <ChevronRight size={20} className="text-slate-300 dark:text-slate-600" />
                    </button>
                    <button className="flex items-center gap-4 px-5 py-4 w-full text-left group hover:bg-slate-50 dark:hover:bg-zinc-700/50 transition-colors rounded-b-2xl">
                        <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-blue-50 dark:bg-primary/10 text-primary shrink-0 transition-transform group-hover:scale-110">
                            <LayoutGrid size={20} />
                        </div>
                        <div className="flex-1">
                            <p className="text-[15px] font-medium text-slate-900 dark:text-white">分类管理</p>
                        </div>
                        <ChevronRight size={20} className="text-slate-300 dark:text-slate-600" />
                    </button>
                </section>

                {/* Settings Group 2 */}
                <section className="flex flex-col bg-white dark:bg-zinc-800 rounded-2xl shadow-soft border border-slate-100 dark:border-zinc-700 divide-y divide-slate-50 dark:divide-zinc-700/50">
                    <button className="flex items-center gap-4 px-5 py-4 w-full text-left group hover:bg-slate-50 dark:hover:bg-zinc-700/50 transition-colors rounded-t-2xl">
                        <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-purple-50 dark:bg-purple-900/20 text-purple-500 shrink-0 transition-transform group-hover:scale-110">
                            <Download size={20} />
                        </div>
                        <div className="flex-1">
                            <p className="text-[15px] font-medium text-slate-900 dark:text-white">账单导出</p>
                        </div>
                        <ChevronRight size={20} className="text-slate-300 dark:text-slate-600" />
                    </button>
                    <div className="flex items-center gap-4 px-5 py-4 w-full rounded-b-2xl">
                        <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-indigo-50 dark:bg-indigo-900/20 text-indigo-500 shrink-0">
                            <Sparkles size={20} fill="currentColor" />
                        </div>
                        <div className="flex-1 flex flex-col">
                            <p className="text-[15px] font-medium text-slate-900 dark:text-white">AI 自动分类</p>
                            <p className="text-xs text-slate-400 dark:text-slate-500">自动识别支出类别</p>
                        </div>
                        <div className="relative inline-flex items-center cursor-pointer">
                            <input type="checkbox" className="sr-only peer" defaultChecked />
                            <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 dark:peer-focus:ring-blue-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-primary"></div>
                        </div>
                    </div>
                </section>

                 {/* Settings Group 3 */}
                 <section className="flex flex-col bg-white dark:bg-zinc-800 rounded-2xl shadow-soft border border-slate-100 dark:border-zinc-700">
                    <button className="flex items-center gap-4 px-5 py-4 w-full text-left group hover:bg-slate-50 dark:hover:bg-zinc-700/50 transition-colors rounded-2xl">
                        <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-slate-50 dark:bg-slate-700/50 text-slate-500 shrink-0 transition-transform group-hover:scale-110">
                            <Info size={20} />
                        </div>
                        <div className="flex-1">
                            <p className="text-[15px] font-medium text-slate-900 dark:text-white">关于我们</p>
                        </div>
                        <ChevronRight size={20} className="text-slate-300 dark:text-slate-600" />
                    </button>
                </section>

                <div className="mt-2 mb-6">
                    <button className="w-full py-3 text-center text-sm font-semibold text-red-500 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-900/10 rounded-xl transition-colors flex items-center justify-center gap-2">
                        <LogOut size={16} />
                        退出登录
                    </button>
                    <p className="text-center text-xs text-slate-400 mt-2">版本 2.4.0</p>
                </div>
            </main>
        </div>
    );
};