import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { mockApi } from '@/services';
import { ProductCard } from '@/components/domain/ProductCard';
import { formatNumber } from '@/utils';


interface ShopPageProps {
    params: Promise<{ slug: string }>;
}

export async function generateMetadata({
    params,
}: ShopPageProps): Promise<Metadata> {
    const { slug } = await params;
    const res = await mockApi.getShopBySlug(slug);

    if (!res.data) {
        return { title: 'Cửa hàng không tồn tại | Pet Store' };
    }

    return {
        title: `${res.data.name} | Pet Store`,
        description: res.data.description,
    };
}

export default async function ShopPage({ params }: ShopPageProps) {
    const { slug } = await params;
    const [shopRes, productsRes] = await Promise.all([
        mockApi.getShopBySlug(slug),
        mockApi.getProducts({ pageSize: 100 }),
    ]);

    if (!shopRes.data) {
        notFound();
    }

    const shop = shopRes.data;
    const products =
        productsRes.data?.items.filter((p) => p.shopId === shop.id) || [];

    return (
        <div className="min-h-[calc(100vh-72px)]">
            {/* Shop Banner */}
            <div className="h-[200px] bg-gradient-to-br from-indigo-500 via-violet-500 to-purple-300 relative">
                <div
                    className="absolute inset-0"
                    style={{
                        backgroundImage:
                            "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.08'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E\")",
                        backgroundRepeat: 'repeat',
                    }}
                />
            </div>

            <div className="max-w-[1280px] mx-auto px-6">
                {/* Shop Header */}
                <div className="-mt-14 p-6 bg-white rounded-[20px] shadow-[0_8px_32px_rgba(0,0,0,0.08)] mb-8 flex flex-col md:flex-row gap-6">
                    <div className="flex-shrink-0">
                        <div className="w-[100px] h-[100px] rounded-[20px] bg-gradient-to-br from-indigo-500 to-violet-400 flex items-center justify-center text-white text-[2.5rem] font-extrabold shadow-[0_8px_24px_rgba(99,102,241,0.3)] border-4 border-white md:w-[100px] md:h-[100px]">{shop.name.charAt(0)}</div>
                    </div>
                    <div className="flex-1 flex flex-col gap-3">
                        <div className="flex items-center gap-2">
                            <h1 className="text-2xl font-extrabold text-slate-800 m-0">{shop.name}</h1>
                            {shop.isVerified && (
                                <span className="inline-flex items-center justify-center w-6 h-6 bg-gradient-to-br from-green-500 to-green-600 text-white rounded-full text-xs font-bold" title="Đã xác minh">✓</span>
                            )}
                        </div>
                        <p className="text-sm text-slate-500 m-0 leading-relaxed">{shop.description}</p>
                        <div className="flex items-center gap-6 pt-3 border-t border-slate-100 mt-auto">
                            <div className="flex flex-col gap-1">
                                <span className="text-base font-bold text-slate-700">★ {shop.rating}</span>
                                <span className="text-xs text-slate-400">{formatNumber(shop.reviewCount)} đánh giá</span>
                            </div>
                            <div className="w-px h-8 bg-slate-200" />
                            <div className="flex flex-col gap-1">
                                <span className="text-base font-bold text-slate-700">{formatNumber(shop.productCount)}</span>
                                <span className="text-xs text-slate-400">Sản phẩm</span>
                            </div>
                            <div className="w-px h-8 bg-slate-200" />
                            <div className="flex flex-col gap-1">
                                <span className="text-base font-bold text-slate-700">{formatNumber(shop.followerCount)}</span>
                                <span className="text-xs text-slate-400">Theo dõi</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Products Section */}
                <section className="pb-16">
                    <h2 className="text-xl font-bold text-slate-800 mb-6">Sản phẩm ({products.length})</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                        {products.map((product) => (
                            <ProductCard key={product.id} product={product} />
                        ))}
                    </div>
                </section>
            </div>
        </div>
    );
}
