import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Delete, CheckCircle2, ScanLine, CalendarDays, FileEdit, Sparkles, Croissant, Train, Coffee, DollarSign, ArrowLeft, Mic } from 'lucide-react';

export const Entry: React.FC = () => {
    const navigate = useNavigate();
    const [amount, setAmount] = useState('24.50');
    const [type, setType] = useState<'expense' | 'income'>('expense');
    const [note, setNote] = useState('');
    const [isListening, setIsListening] = useState(false);

    const handleKeyPress = (key: string) => {
        if (key === 'C') {
            setAmount('0');
        } else if (key === 'backspace') {
            setAmount(prev => prev.length > 1 ? prev.slice(0, -1) : '0');
        } else if (key === '=') {
            // Calculator logic could go here
        } else {
            setAmount(prev => prev === '0' && key !== '.' ? key : prev + key);
        }
    };

    const startListening = () => {
        const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
        
        if (!SpeechRecognition) {
            alert('您的浏览器不支持语音识别功能。');
            return;
        }

        const recognition = new SpeechRecognition();
        recognition.lang = 'zh-CN';
        recognition.continuous = false;
        recognition.interimResults = false;

        recognition.onstart = () => {
            setIsListening(true);
        };

        recognition.onresult = (event: any) => {
            const transcript = event.results[0][0].transcript;
            setNote(prev => prev ? prev + ' ' + transcript : transcript);
            setIsListening(false);
        };

        recognition.onerror = (event: any) => {
            console.error('Speech recognition error', event.error);
            setIsListening(false);
        };

        recognition.onend = () => {
            setIsListening(false);
        };

        recognition.start();
    };

    return (
        <div className="flex flex-col h-full min-h-screen bg-background-light dark:bg-background-dark">
            {/* Top Bar */}
            <div className="flex items-center justify-between px-6 pt-8 pb-4 z-10">
                <button 
                    onClick={() => navigate(-1)}
                    className="text-slate-400 hover:text-slate-600 dark:text-slate-500 dark:hover:text-slate-300 font-medium text-lg transition-colors"
                >
                    取消
                </button>
                {/* Mode Toggle */}
                <div className="flex h-10 items-center bg-white dark:bg-zinc-800 rounded-full p-1 shadow-sm border border-slate-100 dark:border-zinc-700/50">
                    <button className="flex items-center justify-center px-5 h-full rounded-full bg-slate-900 dark:bg-white text-white dark:text-black text-sm font-bold shadow-sm transition-all">
                        手动
                    </button>
                    <button className="flex items-center justify-center px-5 h-full rounded-full text-slate-500 dark:text-slate-400 text-sm font-medium hover:text-slate-900 dark:hover:text-white transition-all">
                        语音
                    </button>
                </div>
                <div className="w-16"></div> {/* Spacer */}
            </div>

            {/* Scrollable Content */}
            <div className="flex-1 flex flex-col px-6 overflow-y-auto no-scrollbar pb-4">
                {/* Type Toggles */}
                <div className="flex justify-center mt-4 mb-2">
                    <div className="inline-flex gap-4">
                        <button 
                            onClick={() => setType('expense')}
                            className={`font-bold pb-1 border-b-2 transition-all ${type === 'expense' ? 'text-slate-900 dark:text-white border-primary' : 'text-slate-400 dark:text-slate-600 border-transparent'}`}
                        >
                            支出
                        </button>
                        <button 
                            onClick={() => setType('income')}
                            className={`font-bold pb-1 border-b-2 transition-all ${type === 'income' ? 'text-slate-900 dark:text-white border-primary' : 'text-slate-400 dark:text-slate-600 border-transparent'}`}
                        >
                            收入
                        </button>
                    </div>
                </div>

                {/* Amount Display */}
                <div className="flex flex-col items-center justify-center py-6">
                    <div className="relative">
                        <span className="absolute -left-8 top-2 text-2xl text-slate-400 dark:text-slate-600 font-medium">¥</span>
                        <h1 className="text-6xl font-extrabold text-slate-900 dark:text-white tracking-tight leading-none">
                            {amount}
                        </h1>
                    </div>
                    <p className="text-slate-400 dark:text-slate-600 text-sm font-medium mt-2 flex items-center gap-1">
                        CNY
                    </p>
                </div>

                {/* Smart Suggestions */}
                <div className="mt-2 mb-6">
                    <div className="flex items-center justify-between mb-3">
                        <p className="text-slate-500 dark:text-slate-400 text-xs font-bold uppercase tracking-wider flex items-center gap-1">
                            <Sparkles size={14} className="text-primary" />
                            早间建议
                        </p>
                        <button className="text-primary text-xs font-semibold">查看全部</button>
                    </div>
                    <div className="flex flex-wrap gap-3">
                        <button className="group flex items-center gap-2 pl-2 pr-4 py-2 bg-white dark:bg-zinc-800 border border-primary/30 dark:border-primary/20 rounded-2xl shadow-glow hover:border-primary transition-all">
                            <div className="flex items-center justify-center w-8 h-8 rounded-full bg-orange-100 dark:bg-orange-900/30 text-orange-600 dark:text-orange-400">
                                <Croissant size={18} />
                            </div>
                            <span className="text-sm font-bold text-slate-900 dark:text-white">早餐</span>
                            <div className="w-2 h-2 rounded-full bg-primary ml-1 animate-pulse"></div>
                        </button>
                        <button className="flex items-center gap-2 pl-2 pr-4 py-2 bg-white dark:bg-zinc-800 border border-transparent rounded-2xl shadow-sm text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-zinc-700 transition-all">
                            <div className="flex items-center justify-center w-8 h-8 rounded-full bg-slate-100 dark:bg-zinc-700 text-slate-500 dark:text-slate-400">
                                <Train size={18} />
                            </div>
                            <span className="text-sm font-medium">地铁</span>
                        </button>
                         <button className="flex items-center gap-2 pl-2 pr-4 py-2 bg-white dark:bg-zinc-800 border border-transparent rounded-2xl shadow-sm text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-zinc-700 transition-all">
                            <div className="flex items-center justify-center w-8 h-8 rounded-full bg-slate-100 dark:bg-zinc-700 text-slate-500 dark:text-slate-400">
                                <Coffee size={18} />
                            </div>
                            <span className="text-sm font-medium">咖啡</span>
                        </button>
                    </div>
                </div>

                {/* Note Input */}
                <div className="mb-6">
                    <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2 block">备注</label>
                    <div className="relative">
                        <input 
                            type="text" 
                            value={note}
                            onChange={(e) => setNote(e.target.value)}
                            placeholder="添加备注..."
                            className="w-full bg-white dark:bg-zinc-800 border border-slate-100 dark:border-zinc-700/50 rounded-xl py-3 pl-4 pr-12 text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all shadow-sm"
                        />
                        <button 
                            onClick={startListening}
                            className={`absolute right-2 top-1/2 -translate-y-1/2 p-2 rounded-lg transition-colors ${isListening ? 'text-red-500 bg-red-50 dark:bg-red-900/20 animate-pulse' : 'text-slate-400 hover:text-primary hover:bg-slate-50 dark:hover:bg-zinc-700'}`}
                        >
                            <Mic size={20} />
                        </button>
                    </div>
                </div>

                {/* Actions Grid */}
                <div className="grid grid-cols-3 gap-3 mb-6">
                    <button className="flex flex-col items-center justify-center gap-1 py-3 bg-white dark:bg-zinc-800 rounded-xl shadow-sm border border-slate-100 dark:border-zinc-700/50 hover:bg-slate-50 dark:hover:bg-zinc-700 transition-all group">
                        <ScanLine size={20} className="text-primary group-hover:scale-110 transition-transform" />
                        <span className="text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wide">扫描</span>
                    </button>
                    <button className="flex flex-col items-center justify-center gap-1 py-3 bg-white dark:bg-zinc-800 rounded-xl shadow-sm border border-slate-100 dark:border-zinc-700/50 hover:bg-slate-50 dark:hover:bg-zinc-700 transition-all group">
                        <CalendarDays size={20} className="text-slate-400 dark:text-slate-500 group-hover:text-primary transition-colors" />
                        <span className="text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wide">今天</span>
                    </button>
                    <button className="flex flex-col items-center justify-center gap-1 py-3 bg-white dark:bg-zinc-800 rounded-xl shadow-sm border border-slate-100 dark:border-zinc-700/50 hover:bg-slate-50 dark:hover:bg-zinc-700 transition-all group">
                        <FileEdit size={20} className="text-slate-400 dark:text-slate-500 group-hover:text-primary transition-colors" />
                        <span className="text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wide">分类</span>
                    </button>
                </div>
            </div>

            {/* Keypad */}
            <div className="bg-white dark:bg-zinc-900 rounded-t-[2rem] shadow-[0_-4px_20px_-4px_rgba(0,0,0,0.05)] border-t border-slate-100 dark:border-zinc-800 pt-6 pb-8 px-6">
                <div className="grid grid-cols-4 gap-4 mb-6">
                    {['1', '2', '3'].map(n => (
                         <button key={n} onClick={() => handleKeyPress(n)} className="h-14 rounded-2xl text-2xl font-semibold text-slate-900 dark:text-white hover:bg-slate-50 dark:hover:bg-zinc-800 active:scale-95 transition-all">{n}</button>
                    ))}
                    <button onClick={() => handleKeyPress('backspace')} className="h-14 rounded-2xl text-xl font-medium text-primary bg-primary/5 dark:bg-primary/10 hover:bg-primary/10 dark:hover:bg-primary/20 active:scale-95 transition-all flex items-center justify-center">
                        <Delete size={24} />
                    </button>
                    
                    {['4', '5', '6'].map(n => (
                         <button key={n} onClick={() => handleKeyPress(n)} className="h-14 rounded-2xl text-2xl font-semibold text-slate-900 dark:text-white hover:bg-slate-50 dark:hover:bg-zinc-800 active:scale-95 transition-all">{n}</button>
                    ))}
                     <button className="h-14 rounded-2xl text-2xl font-medium text-slate-400 dark:text-slate-500 hover:bg-slate-50 dark:hover:bg-zinc-800 active:scale-95 transition-all">-</button>

                    {['7', '8', '9'].map(n => (
                         <button key={n} onClick={() => handleKeyPress(n)} className="h-14 rounded-2xl text-2xl font-semibold text-slate-900 dark:text-white hover:bg-slate-50 dark:hover:bg-zinc-800 active:scale-95 transition-all">{n}</button>
                    ))}
                     <button className="h-14 rounded-2xl text-2xl font-medium text-slate-400 dark:text-slate-500 hover:bg-slate-50 dark:hover:bg-zinc-800 active:scale-95 transition-all">+</button>
                    
                    <button onClick={() => handleKeyPress('.')} className="h-14 rounded-2xl text-2xl font-semibold text-slate-900 dark:text-white hover:bg-slate-50 dark:hover:bg-zinc-800 active:scale-95 transition-all">.</button>
                    <button onClick={() => handleKeyPress('0')} className="h-14 rounded-2xl text-2xl font-semibold text-slate-900 dark:text-white hover:bg-slate-50 dark:hover:bg-zinc-800 active:scale-95 transition-all">0</button>
                    <button onClick={() => handleKeyPress('C')} className="h-14 rounded-2xl text-lg font-medium text-slate-400 dark:text-slate-500 hover:bg-slate-50 dark:hover:bg-zinc-800 active:scale-95 transition-all">C</button>
                    <button onClick={() => handleKeyPress('=')} className="h-14 rounded-2xl text-xl font-medium text-slate-400 dark:text-slate-500 hover:bg-slate-50 dark:hover:bg-zinc-800 active:scale-95 transition-all">=</button>
                </div>
                <button 
                    onClick={() => navigate('/')}
                    className="w-full bg-primary hover:bg-blue-500 text-white rounded-xl py-4 flex items-center justify-center gap-3 shadow-lg shadow-blue-500/30 transition-all active:scale-[0.98]"
                >
                    <span className="text-lg font-bold">保存</span>
                    <CheckCircle2 size={24} />
                </button>
            </div>
        </div>
    );
};