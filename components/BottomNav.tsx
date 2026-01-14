import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Home, Wallet, BarChart3, User } from 'lucide-react';

export const BottomNav: React.FC = () => {
    const navigate = useNavigate();
    const location = useLocation();
    
    const isActive = (path: string) => location.pathname === path;

    return (
        <nav className="fixed bottom-0 left-0 right-0 z-30 mx-auto max-w-md border-t border-gray-100 dark:border-zinc-800 bg-white/95 dark:bg-background-dark/95 px-6 pb-6 pt-3 backdrop-blur-lg">
            <ul className="flex items-center justify-between">
                <li>
                    <button 
                        onClick={() => navigate('/')}
                        className={`flex flex-col items-center gap-1 transition-colors ${isActive('/') ? 'text-primary' : 'text-gray-400 hover:text-gray-600 dark:hover:text-gray-200'}`}
                    >
                        <Home size={24} strokeWidth={isActive('/') ? 2.5 : 2} />
                        <span className={`text-[10px] ${isActive('/') ? 'font-bold' : 'font-medium'}`}>首页</span>
                    </button>
                </li>
                <li>
                    <button 
                        onClick={() => navigate('/wallet')}
                        className={`flex flex-col items-center gap-1 transition-colors ${isActive('/wallet') ? 'text-primary' : 'text-gray-400 hover:text-gray-600 dark:hover:text-gray-200'}`}
                    >
                        <Wallet size={24} strokeWidth={isActive('/wallet') ? 2.5 : 2} />
                        <span className={`text-[10px] ${isActive('/wallet') ? 'font-bold' : 'font-medium'}`}>账户</span>
                    </button>
                </li>
                <li>
                    <button 
                        onClick={() => navigate('/insights')}
                        className={`flex flex-col items-center gap-1 transition-colors ${isActive('/insights') ? 'text-primary' : 'text-gray-400 hover:text-gray-600 dark:hover:text-gray-200'}`}
                    >
                        <BarChart3 size={24} strokeWidth={isActive('/insights') ? 2.5 : 2} />
                        <span className={`text-[10px] ${isActive('/insights') ? 'font-bold' : 'font-medium'}`}>报表</span>
                    </button>
                </li>
                <li>
                    <button 
                         onClick={() => navigate('/profile')}
                         className={`flex flex-col items-center gap-1 transition-colors ${isActive('/profile') ? 'text-primary' : 'text-gray-400 hover:text-gray-600 dark:hover:text-gray-200'}`}
                    >
                        <User size={24} strokeWidth={isActive('/profile') ? 2.5 : 2} />
                        <span className={`text-[10px] ${isActive('/profile') ? 'font-bold' : 'font-medium'}`}>我的</span>
                    </button>
                </li>
            </ul>
        </nav>
    );
};