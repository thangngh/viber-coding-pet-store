import type { Metadata } from 'next';
import './globals.css';
import { Header, Footer } from '@/components/layout';

export const metadata: Metadata = {
    title: 'Pet Store - Thiên đường mua sắm cho thú cưng',
    description:
        'Cửa hàng trực tuyến cho thú cưng với đa dạng sản phẩm chất lượng cao cho chó, mèo và các loại thú cưng khác.',
    keywords:
        'pet store, thú cưng, chó, mèo, thức ăn thú cưng, phụ kiện thú cưng',
    openGraph: {
        title: 'Pet Store - Thiên đường mua sắm cho thú cưng',
        description:
            'Cửa hàng trực tuyến cho thú cưng với đa dạng sản phẩm chất lượng cao.',
        type: 'website',
    },
};

export default function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <html lang="vi">
            <body>
                <div
                    style={{
                        display: 'flex',
                        flexDirection: 'column',
                        minHeight: '100vh',
                    }}
                >
                    <Header />
                    <main style={{ flex: 1 }}>{children}</main>
                    <Footer />
                </div>
            </body>
        </html>
    );
}
