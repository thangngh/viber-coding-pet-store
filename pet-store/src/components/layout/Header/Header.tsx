'use client';

import Link from 'next/link';
import { useCart } from '@/hooks';
import { COMMON } from '@/messages';

export function Header() {
    const { itemCount } = useCart();

    return (
        <header className="sticky top-0 z-100 bg-white/80 backdrop-blur-md border-b border-[rgba(0,0,0,0.05)]">
            <div className="max-w-[1280px] mx-auto px-6 h-18 flex items-center justify-between gap-8">
                <Link href="/" className="flex items-center gap-2 no-underline transform transition-transform duration-200 hover:scale-[1.02]">
                    <span className="text-2xl">🐾</span>
                    <span className="text-xl font-extrabold bg-gradient-to-br from-indigo-500 to-violet-500 bg-clip-text text-transparent">Pet Store</span>
                </Link>

                <nav className="hidden md:flex items-center gap-2">
                    <Link href="/" className="px-3 py-2 text-sm font-medium text-slate-500 rounded-lg hover:text-indigo-500 hover:bg-indigo-50">{COMMON.NAV_HOME}</Link>
                    <Link href="/shops" className="px-3 py-2 text-sm font-medium text-slate-500 rounded-lg hover:text-indigo-500 hover:bg-indigo-50">{COMMON.NAV_SHOPS}</Link>
                </nav>

                <div className="flex items-center gap-4">
                    <Link href="/cart" className="relative flex items-center justify-center w-11 h-11 rounded-lg bg-gradient-to-br from-slate-50 to-slate-100 hover:bg-indigo-500 transition-colors">
                        <span className="text-lg transition-colors">🛒</span>
                        {itemCount > 0 && (
                            <span className="absolute -top-1 -right-1 min-w-[20px] h-5 px-1.5 bg-gradient-to-br from-red-500 to-red-600 text-white text-[0.65rem] font-extrabold rounded-[10px] flex items-center justify-center shadow-[0_2px_8px_rgba(239,68,68,0.3)]">{itemCount}</span>
                        )}
                    </Link>
                    <Link href="/orders" className="px-3 py-2 text-sm font-medium text-slate-500 rounded-lg hover:text-indigo-500 hover:bg-indigo-50">{COMMON.NAV_ORDERS}</Link>
                </div>
            </div>
        </header>
    );
}
