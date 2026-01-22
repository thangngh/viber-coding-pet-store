import Link from 'next/link';

export function Footer() {
    return (
        <footer className="bg-gradient-to-b from-slate-50 to-slate-100 border-t border-[rgba(0,0,0,0.05)] mt-auto">
            <div className="max-w-[1280px] mx-auto py-12 px-6">
                <div className="grid grid-cols-[2fr_1fr_1fr_1fr] gap-8 md:grid-cols-2">
                    <div className="flex flex-col gap-4 items-start md:items-start">
                        <Link href="/" className="flex items-center gap-2 no-underline w-fit">
                            <span className="text-xl">🐾</span>
                            <span className="text-lg font-extrabold bg-gradient-to-br from-indigo-500 to-violet-500 bg-clip-text text-transparent">Pet Store</span>
                        </Link>
                        <p className="text-sm text-slate-500 max-w-[280px]">Thiên đường mua sắm cho thú cưng của bạn</p>
                    </div>

                    <div className="flex flex-col gap-3">
                        <h4 className="text-sm font-semibold text-slate-800 m-0">Cửa hàng</h4>
                        <Link href="/shops" className="text-sm text-slate-500 hover:text-indigo-500">Danh sách cửa hàng</Link>
                        <Link href="/" className="text-sm text-slate-500 hover:text-indigo-500">Sản phẩm mới</Link>
                        <Link href="/" className="text-sm text-slate-500 hover:text-indigo-500">Khuyến mãi</Link>
                    </div>

                    <div className="flex flex-col gap-3">
                        <h4 className="text-sm font-semibold text-slate-800 m-0">Hỗ trợ</h4>
                        <Link href="/" className="text-sm text-slate-500 hover:text-indigo-500">Hướng dẫn mua hàng</Link>
                        <Link href="/" className="text-sm text-slate-500 hover:text-indigo-500">Chính sách đổi trả</Link>
                        <Link href="/" className="text-sm text-slate-500 hover:text-indigo-500">Liên hệ</Link>
                    </div>

                    <div className="flex flex-col gap-3">
                        <h4 className="text-sm font-semibold text-slate-800 m-0">Theo dõi</h4>
                        <a href="#" className="text-sm text-slate-500 hover:text-indigo-500">Facebook</a>
                        <a href="#" className="text-sm text-slate-500 hover:text-indigo-500">Instagram</a>
                        <a href="#" className="text-sm text-slate-500 hover:text-indigo-500">TikTok</a>
                    </div>
                </div>

                <div className="mt-8 pt-6 border-t border-[rgba(0,0,0,0.05)]">
                    <p className="text-xs text-slate-400 text-center">© 2024 Pet Store. Tất cả quyền được bảo lưu.</p>
                </div>
            </div>
        </footer>
    );
}
