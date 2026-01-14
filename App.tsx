import React, { useState } from 'react';
import { HashRouter, Routes, Route, useLocation, useNavigate } from 'react-router-dom';
import { Home } from './pages/Home';
import { Entry } from './pages/Entry';
import { Insights } from './pages/Insights';
import { Profile } from './pages/Profile';
import { Wallet } from './pages/Wallet';
import { BottomNav } from './components/BottomNav';

const AppContent: React.FC = () => {
    const location = useLocation();
    // We hide the bottom nav on the Entry page to give it a modal/full-screen feel
    const showBottomNav = location.pathname !== '/entry';

    return (
        <div className="relative flex h-full min-h-screen w-full flex-col overflow-x-hidden max-w-md mx-auto bg-background-light dark:bg-background-dark shadow-2xl font-display text-gray-900 dark:text-gray-100 transition-colors duration-200">
            <div className={`flex-1 ${showBottomNav ? 'pb-24' : ''}`}>
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/entry" element={<Entry />} />
                    <Route path="/wallet" element={<Wallet />} />
                    <Route path="/insights" element={<Insights />} />
                    <Route path="/profile" element={<Profile />} />
                </Routes>
            </div>
            {showBottomNav && <BottomNav />}
        </div>
    );
};

const App: React.FC = () => {
    return (
        <HashRouter>
            <AppContent />
        </HashRouter>
    );
};

export default App;