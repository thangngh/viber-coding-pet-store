import { Metadata } from 'next';
import Link from 'next/link';
import { mockApi } from '@/services';
import { ShopCard } from '@/components/domain/ShopCard';
import { ProductCard } from '@/components/domain/ProductCard';
import { Button } from '@/components/ui/Button';

export const metadata: Metadata = {
    title: 'Pet Store - Trang chủ | Thiên đường mua sắm cho thú cưng',
};

export default async function HomePage() {
    const [shopsRes, productsRes] = await Promise.all([
        mockApi.getShops(),
        mockApi.getProducts({ pageSize: 8 }),
    ]);

    const shops = shopsRes.data || [];
    const products = productsRes.data?.items || [];

    return (
        <div className="flex flex-col gap-16 pb-16">
            {/* Hero Section */}
            <section className="flex flex-col md:flex-row items-center gap-16 p-16 max-w-[1280px] mx-auto">
                <div className="flex-1">
                    <h1 className="text-[3.5rem] font-extrabold leading-tight text-slate-800 mb-6">
                        Thiên đường mua sắm
                        <br />
                        <span className="bg-gradient-to-br from-indigo-500 to-violet-400 bg-clip-text text-transparent">cho thú cưng</span>{' '}
                        🐾
                    </h1>
                    <p className="text-lg text-slate-500 leading-relaxed max-w-lg mb-8">
                        Khám phá hàng nghìn sản phẩm chất lượng cao cho cún, mèo
                        và thú cưng yêu quý của bạn
                    </p>
                    <div className="flex gap-4">
                        <Link href="/shops">
                            <Button size="lg">Khám phá ngay</Button>
                        </Link>
                    </div>
                </div>
                <div className="flex-1 flex flex-wrap gap-4 justify-center max-w-[400px]">
                    <div className="text-4xl p-6 bg-white rounded-3xl shadow-[0_8px_32px_rgba(99,102,241,0.1)] hover:transform hover:scale-105">🐕</div>
                    <div className="text-4xl p-6 bg-white rounded-3xl shadow-[0_8px_32px_rgba(99,102,241,0.1)] hover:transform hover:scale-105">🐱</div>
                    <div className="text-4xl p-6 bg-white rounded-3xl shadow-[0_8px_32px_rgba(99,102,241,0.1)] hover:transform hover:scale-105">🐦</div>
                    <div className="text-4xl p-6 bg-white rounded-3xl shadow-[0_8px_32px_rgba(99,102,241,0.1)] hover:transform hover:scale-105">🐠</div>
                </div>
            </section>

            {/* Pet Types Filter */}
            <section className="-mt-8">
                <div className="max-w-[1280px] mx-auto px-6">
                    <div className="flex gap-4 justify-center flex-wrap">
                        <Link href="/" className="flex flex-col items-center gap-2 p-5 bg-white rounded-[16px] shadow-md border-2 border-transparent hover:-translate-y-1 hover:border-indigo-500 hover:shadow-lg">
                            <span className="text-2xl">🐕</span>
                            <span className="text-sm font-semibold text-slate-800">Chó</span>
                        </Link>
                        <Link href="/" className="flex flex-col items-center gap-2 p-5 bg-white rounded-[16px] shadow-md border-2 border-transparent hover:-translate-y-1 hover:border-indigo-500 hover:shadow-lg">
                            <span className="text-2xl">🐱</span>
                            <span className="text-sm font-semibold text-slate-800">Mèo</span>
                        </Link>
                        <Link href="/" className="flex flex-col items-center gap-2 p-5 bg-white rounded-[16px] shadow-md border-2 border-transparent hover:-translate-y-1 hover:border-indigo-500 hover:shadow-lg">
                            <span className="text-2xl">🐦</span>
                            <span className="text-sm font-semibold text-slate-800">Chim</span>
                        </Link>
                        <Link href="/" className="flex flex-col items-center gap-2 p-5 bg-white rounded-[16px] shadow-md border-2 border-transparent hover:-translate-y-1 hover:border-indigo-500 hover:shadow-lg">
                            <span className="text-2xl">🐠</span>
                            <span className="text-sm font-semibold text-slate-800">Cá</span>
                        </Link>
                        <Link href="/" className="flex flex-col items-center gap-2 p-5 bg-white rounded-[16px] shadow-md border-2 border-transparent hover:-translate-y-1 hover:border-indigo-500 hover:shadow-lg">
                            <span className="text-2xl">🐹</span>
                            <span className="text-sm font-semibold text-slate-800">Khác</span>
                        </Link>
                    </div>
                </div>
            </section>

            {/* Featured Shops */}
            <section>
                <div className="max-w-[1280px] mx-auto px-6">
                    <div className="flex items-center justify-between mb-8">
                        <h2 className="text-2xl font-bold text-slate-800">Cửa hàng nổi bật</h2>
                        <Link href="/shops" className="text-sm font-semibold text-indigo-500">Xem tất cả →</Link>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {shops.slice(0, 4).map((shop) => (
                            <ShopCard key={shop.id} shop={shop} />
                        ))}
                    </div>
                </div>
            </section>

            {/* Featured Products */}
            <section>
                <div className="max-w-[1280px] mx-auto px-6">
                    <div className="flex items-center justify-between mb-8">
                        <h2 className="text-2xl font-bold text-slate-800">Sản phẩm nổi bật</h2>
                        <Link href="/shops" className="text-sm font-semibold text-indigo-500">Xem tất cả →</Link>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                        {products.map((product) => (
                            <ProductCard key={product.id} product={product} />
                        ))}
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section className="bg-gradient-to-br from-indigo-500 to-violet-500 -mx-6">
                <div className="max-w-[1280px] mx-auto px-6 py-16">
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
                        <div className="flex flex-col items-center text-center gap-3 p-8 bg-white/10 backdrop-blur rounded-[20px] border border-white/20 hover:-translate-y-1 transition">
                            <span className="text-3xl">🚚</span>
                            <h3 className="text-lg font-bold text-white m-0">Giao hàng nhanh</h3>
                            <p className="text-sm text-white/80 m-0">Giao hàng trong 24h cho nội thành</p>
                        </div>
                        <div className="flex flex-col items-center text-center gap-3 p-8 bg-white/10 backdrop-blur rounded-[20px] border border-white/20 hover:-translate-y-1 transition">
                            <span className="text-3xl">✨</span>
                            <h3 className="text-lg font-bold text-white m-0">Chính hãng 100%</h3>
                            <p className="text-sm text-white/80 m-0">Đảm bảo sản phẩm chất lượng cao</p>
                        </div>
                        <div className="flex flex-col items-center text-center gap-3 p-8 bg-white/10 backdrop-blur rounded-[20px] border border-white/20 hover:-translate-y-1 transition">
                            <span className="text-3xl">🔄</span>
                            <h3 className="text-lg font-bold text-white m-0">Đổi trả dễ dàng</h3>
                            <p className="text-sm text-white/80 m-0">Đổi trả trong 7 ngày nếu có lỗi</p>
                        </div>
                        <div className="flex flex-col items-center text-center gap-3 p-8 bg-white/10 backdrop-blur rounded-[20px] border border-white/20 hover:-translate-y-1 transition">
                            <span className="text-3xl">💬</span>
                            <h3 className="text-lg font-bold text-white m-0">Hỗ trợ 24/7</h3>
                            <p className="text-sm text-white/80 m-0">Luôn sẵn sàng hỗ trợ bạn</p>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
