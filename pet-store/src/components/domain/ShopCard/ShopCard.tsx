import Link from 'next/link';
import type { Shop } from '@/types';
import { formatNumber } from '@/utils';

interface ShopCardProps {
    shop: Shop;
}

export function ShopCard({ shop }: ShopCardProps) {
    return (
        <Link href={`/shop/${shop.slug}`} className="flex flex-col bg-white rounded-[20px] overflow-hidden no-underline text-inherit transform transition-all duration-300 shadow-[0_4px_20px_rgba(0,0,0,0.04)] border border-[rgba(0,0,0,0.04)] hover:-translate-y-2 hover:shadow-[0_12px_40px_rgba(139,92,246,0.15)] hover:border-[rgba(139,92,246,0.2)]">
            <div className="h-24 bg-gradient-to-br from-indigo-500 to-violet-400 relative overflow-hidden">
                <div className="absolute inset-0 flex items-center justify-center text-3xl opacity-30">🏪</div>
            </div>

            <div className="p-5 flex flex-col gap-4">
                <div className="flex gap-4 -mt-10">
                    <div className="flex-shrink-0">
                        <div className="w-16 h-16 rounded-[12px] bg-gradient-to-br from-indigo-500 to-violet-500 flex items-center justify-center text-white text-xl font-bold shadow-[0_4px_12px_rgba(99,102,241,0.3)] border-4 border-white">{shop.name.charAt(0)}</div>
                    </div>
                    <div className="flex-1 flex flex-col justify-end gap-1">
                        <div className="flex items-center gap-2">
                            <h3 className="text-base font-bold text-slate-800 m-0 truncate">{shop.name}</h3>
                            {shop.isVerified && (
                                <span className="inline-flex items-center justify-center w-4 h-4 bg-gradient-to-br from-green-500 to-green-600 text-white rounded-full text-[0.65rem] font-bold" title="Đã xác minh">✓</span>
                            )}
                        </div>
                        <div className="flex items-center gap-2 text-sm text-slate-500">
                            <span className="text-yellow-400">★</span>
                            <span className="font-semibold text-slate-700">{shop.rating}</span>
                            <span className="text-slate-400">({formatNumber(shop.reviewCount)} đánh giá)</span>
                        </div>
                    </div>
                </div>

                <p className="text-sm text-slate-500 m-0 line-clamp-2">{shop.description}</p>

                <div className="flex items-center pt-3 border-t border-slate-100">
                    <div className="flex-1 flex flex-col items-center gap-1">
                        <span className="text-base font-bold text-slate-700">{formatNumber(shop.productCount)}</span>
                        <span className="text-xs text-slate-400">Sản phẩm</span>
                    </div>
                    <div className="w-px h-8 bg-slate-200 mx-3" />
                    <div className="flex-1 flex flex-col items-center gap-1">
                        <span className="text-base font-bold text-slate-700">{formatNumber(shop.followerCount)}</span>
                        <span className="text-xs text-slate-400">Người theo dõi</span>
                    </div>
                </div>
            </div>
        </Link>
    );
}
