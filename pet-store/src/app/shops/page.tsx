import { Metadata } from 'next';
import { mockApi } from '@/services';
import { ShopCard } from '@/components/domain/ShopCard';

export const metadata: Metadata = {
    title: 'Danh sách cửa hàng | Pet Store',
    description:
        'Khám phá các cửa hàng thú cưng uy tín với đa dạng sản phẩm chất lượng cao.',
};

export default async function ShopsPage() {
    const res = await mockApi.getShops();
    const shops = res.data || [];

    return (
        <div className="pt-8 pb-16 min-h-[calc(100vh-72px)]">
            <div className="max-w-[1280px] mx-auto px-6">
                <header className="mb-8">
                    <h1 className="text-2xl font-extrabold text-slate-800 mb-2">Cửa hàng</h1>
                    <p className="text-base text-slate-500">Khám phá {shops.length} cửa hàng thú cưng uy tín</p>
                </header>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {shops.map((shop) => (
                        <ShopCard key={shop.id} shop={shop} />
                    ))}
                </div>
            </div>
        </div>
    );
}
