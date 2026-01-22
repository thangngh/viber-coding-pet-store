'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useCart } from '@/hooks';
import { mockApi } from '@/services';
import { Button } from '@/components/ui/Button';
import { EmptyState } from '@/components/ui/EmptyState';
import { formatCurrency } from '@/utils';
import { COMMON, FORM, ERROR } from '@/messages';
import { shippingSchema, type ShippingFormData } from './schema';

type CheckoutStep = 'shipping' | 'payment' | 'result';

export default function CheckoutPage() {
    const router = useRouter();
    const { items, subtotal, clearCart } = useCart();
    const [step, setStep] = useState<CheckoutStep>('shipping');
    const [paymentMethod, setPaymentMethod] = useState<'cod' | 'bank_transfer'>(
        'cod',
    );
    const [isProcessing, setIsProcessing] = useState(false);
    const [orderResult, setOrderResult] = useState<{
        success: boolean;
        orderId?: string;
        message?: string;
    } | null>(null);

    const {
        register,
        handleSubmit,
        formState: { errors },
        getValues,
    } = useForm<ShippingFormData>({
        resolver: zodResolver(shippingSchema),
        mode: 'onBlur',
    });

    if (items.length === 0 && step !== 'result') {
        return (
            <div className="pt-8 pb-16 min-h-[calc(100vh-72px)]">
                <div className="max-w-[1280px] mx-auto px-6">
                    <EmptyState
                        icon={<span>🛒</span>}
                        title="Giỏ hàng trống"
                        description="Vui lòng thêm sản phẩm vào giỏ hàng trước khi thanh toán"
                        actionLabel="Khám phá sản phẩm"
                        onAction={() => router.push('/shops')}
                    />
                </div>
            </div>
        );
    }

    const shippingFee = 30000;
    const total = subtotal + shippingFee;

    const onShippingSubmit = () => {
        setStep('payment');
    };

    const handlePayment = async () => {
        setIsProcessing(true);

        try {
            const shippingInfo = getValues();
            const orderRes = await mockApi.createOrder({
                items: items.map((item) => ({
                    productId: item.productId,
                    quantity: item.quantity,
                })),
                shippingInfo: {
                    ...shippingInfo,
                    note: shippingInfo.note || undefined,
                },
                paymentMethod,
            });

            if (orderRes.success && orderRes.data) {
                // Process payment
                const paymentRes = await mockApi.processPayment(
                    orderRes.data.id,
                );

                if (paymentRes.success) {
                    clearCart();
                    setOrderResult({
                        success: true,
                        orderId: orderRes.data.id,
                        message: 'Đặt hàng thành công!',
                    });
                } else {
                    setOrderResult({
                        success: false,
                        message:
                            paymentRes.message || ERROR.ORDER_PAYMENT_FAILED,
                    });
                }
            } else {
                setOrderResult({
                    success: false,
                    message: ERROR.ORDER_CREATE_FAILED,
                });
            }
        } catch {
            setOrderResult({
                success: false,
                message: ERROR.GENERIC,
            });
        }

        setIsProcessing(false);
        setStep('result');
    };

    const handleRetry = () => {
        setOrderResult(null);
        setStep('payment');
    };

    return (
        <div className="pt-8 pb-16 min-h-[calc(100vh-72px)]">
            <div className="max-w-[1280px] mx-auto px-6">
                {/* Progress */}
                <div className="flex items-center gap-4 mb-8">
                    <div className={`flex items-center gap-3 p-3 rounded-lg ${step === 'shipping' || step === 'payment' || step === 'result' ? 'bg-indigo-50' : 'bg-white/0'}`}>
                        <span className="w-7 h-7 rounded-full bg-white border border-slate-200 flex items-center justify-center font-bold">1</span>
                        <span className="text-sm font-medium">Thông tin giao hàng</span>
                    </div>
                    <div className="flex-1 h-px bg-slate-200" />
                    <div className={`flex items-center gap-3 p-3 rounded-lg ${step === 'payment' || step === 'result' ? 'bg-indigo-50' : 'bg-white/0'}`}>
                        <span className="w-7 h-7 rounded-full bg-white border border-slate-200 flex items-center justify-center font-bold">2</span>
                        <span className="text-sm font-medium">Thanh toán</span>
                    </div>
                    <div className="flex-1 h-px bg-slate-200" />
                    <div className={`flex items-center gap-3 p-3 rounded-lg ${step === 'result' ? 'bg-indigo-50' : 'bg-white/0'}`}>
                        <span className="w-7 h-7 rounded-full bg-white border border-slate-200 flex items-center justify-center font-bold">3</span>
                        <span className="text-sm font-medium">Kết quả</span>
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-8">
                    {/* Main Content */}
                    <div>
                        {/* Step 1: Shipping */}
                        {step === 'shipping' && (
                            <form onSubmit={handleSubmit(onShippingSubmit)} className="space-y-4">
                                <h2 className="text-xl font-bold">Thông tin giao hàng</h2>

                                <div>
                                    <label className="block text-sm mb-1">{FORM.LABEL_FULLNAME} *</label>
                                    <input {...register('fullName')} className={`w-full border rounded-md px-3 py-2 ${errors.fullName ? 'border-rose-400' : 'border-slate-200'}`} placeholder={FORM.PLACEHOLDER_FULLNAME} />
                                    {errors.fullName && <span className="text-rose-600 text-sm">{errors.fullName.message}</span>}
                                </div>

                                <div>
                                    <label className="block text-sm mb-1">{FORM.LABEL_PHONE} *</label>
                                    <input {...register('phone')} type="tel" className={`w-full border rounded-md px-3 py-2 ${errors.phone ? 'border-rose-400' : 'border-slate-200'}`} placeholder={FORM.PLACEHOLDER_PHONE} />
                                    {errors.phone && <span className="text-rose-600 text-sm">{errors.phone.message}</span>}
                                </div>

                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-sm mb-1">{FORM.LABEL_CITY} *</label>
                                        <input {...register('city')} className={`w-full border rounded-md px-3 py-2 ${errors.city ? 'border-rose-400' : 'border-slate-200'}`} placeholder={FORM.PLACEHOLDER_CITY} />
                                        {errors.city && <span className="text-rose-600 text-sm">{errors.city.message}</span>}
                                    </div>
                                    <div>
                                        <label className="block text-sm mb-1">{FORM.LABEL_DISTRICT} *</label>
                                        <input {...register('district')} className={`w-full border rounded-md px-3 py-2 ${errors.district ? 'border-rose-400' : 'border-slate-200'}`} placeholder={FORM.PLACEHOLDER_DISTRICT} />
                                        {errors.district && <span className="text-rose-600 text-sm">{errors.district.message}</span>}
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-sm mb-1">{FORM.LABEL_WARD} *</label>
                                    <input {...register('ward')} className={`w-full border rounded-md px-3 py-2 ${errors.ward ? 'border-rose-400' : 'border-slate-200'}`} placeholder={FORM.PLACEHOLDER_WARD} />
                                    {errors.ward && <span className="text-rose-600 text-sm">{errors.ward.message}</span>}
                                </div>

                                <div>
                                    <label className="block text-sm mb-1">{FORM.LABEL_ADDRESS} *</label>
                                    <input {...register('address')} className={`w-full border rounded-md px-3 py-2 ${errors.address ? 'border-rose-400' : 'border-slate-200'}`} placeholder={FORM.PLACEHOLDER_ADDRESS} />
                                    {errors.address && <span className="text-rose-600 text-sm">{errors.address.message}</span>}
                                </div>

                                <div>
                                    <label className="block text-sm mb-1">{FORM.LABEL_NOTE}</label>
                                    <textarea {...register('note')} className="w-full border rounded-md px-3 py-2" placeholder={FORM.PLACEHOLDER_NOTE} rows={3} />
                                </div>

                                <Button type="submit" size="lg" fullWidth>Tiếp tục</Button>
                            </form>
                        )}

                        {/* Step 2: Payment */}
                        {step === 'payment' && (
                            <div>
                                <h2 className="text-xl font-bold">Phương thức thanh toán</h2>

                                <div className="flex flex-col gap-3 mt-4">
                                    <label className={`flex items-start gap-3 p-3 border rounded-lg ${paymentMethod === 'cod' ? 'border-indigo-500 bg-indigo-50' : 'border-slate-200'}`}>
                                        <input type="radio" name="paymentMethod" value="cod" checked={paymentMethod === 'cod'} onChange={() => setPaymentMethod('cod')} />
                                        <span className="text-2xl">💵</span>
                                        <div>
                                            <div className="font-semibold">{COMMON.PAYMENT_COD}</div>
                                            <div className="text-sm text-slate-500">Thanh toán bằng tiền mặt khi nhận hàng</div>
                                        </div>
                                    </label>

                                    <label className={`flex items-start gap-3 p-3 border rounded-lg ${paymentMethod === 'bank_transfer' ? 'border-indigo-500 bg-indigo-50' : 'border-slate-200'}`}>
                                        <input type="radio" name="paymentMethod" value="bank_transfer" checked={paymentMethod === 'bank_transfer'} onChange={() => setPaymentMethod('bank_transfer')} />
                                        <span className="text-2xl">🏦</span>
                                        <div>
                                            <div className="font-semibold">{COMMON.PAYMENT_BANK}</div>
                                            <div className="text-sm text-slate-500">Chuyển khoản qua ngân hàng</div>
                                        </div>
                                    </label>
                                </div>

                                <div className="flex gap-3 mt-6">
                                    <Button variant="secondary" onClick={() => setStep('shipping')}>{COMMON.ACTION_BACK}</Button>
                                    <Button size="lg" onClick={handlePayment} isLoading={isProcessing}>{COMMON.ACTION_CONFIRM} ({formatCurrency(total)})</Button>
                                </div>
                            </div>
                        )}

                        {/* Step 3: Result */}
                        {step === 'result' && orderResult && (
                            <div className="text-center py-8">
                                {orderResult.success ? (
                                    <>
                                        <div className="mx-auto w-20 h-20 rounded-full bg-green-100 text-green-600 flex items-center justify-center text-2xl">✓</div>
                                        <h2 className="text-xl font-bold mt-4">Đặt hàng thành công!</h2>
                                        <p className="text-sm text-slate-600 mt-2">Cảm ơn bạn đã đặt hàng. Chúng tôi sẽ liên hệ với bạn sớm nhất.</p>
                                        <div className="flex gap-3 justify-center mt-4">
                                            <Button onClick={() => router.push('/orders')}>Xem đơn hàng</Button>
                                            <Button variant="secondary" onClick={() => router.push('/')}>Về trang chủ</Button>
                                        </div>
                                    </>
                                ) : (
                                    <>
                                        <div className="mx-auto w-20 h-20 rounded-full bg-rose-100 text-rose-600 flex items-center justify-center text-2xl">✕</div>
                                        <h2 className="text-xl font-bold mt-4">Thanh toán thất bại</h2>
                                        <p className="text-sm text-slate-600 mt-2">{orderResult.message}</p>
                                        <div className="flex gap-3 justify-center mt-4">
                                            <Button onClick={handleRetry}>{COMMON.ACTION_RETRY}</Button>
                                        </div>
                                    </>
                                )}
                            </div>
                        )}
                    </div>
                    {/* Order Summary */}
                    {step !== 'result' && (
                        <aside className="p-4 bg-white rounded-lg shadow-sm">
                            <h3 className="text-lg font-semibold mb-4">Đơn hàng của bạn</h3>

                            <div className="flex flex-col gap-3 mb-4">
                                {items.map((item) => (
                                    <div key={item.productId} className="flex items-center gap-3">
                                        <div className="w-12 h-12 rounded-md bg-slate-100 flex items-center justify-center">{item.product.petType === 'dog' ? '🐕' : item.product.petType === 'cat' ? '🐱' : '🐾'}</div>
                                        <div className="flex-1">
                                            <div className="flex items-center justify-between">
                                                <span className="text-sm font-medium text-slate-800">{item.product.name}</span>
                                                <span className="text-sm text-slate-700">{formatCurrency(item.product.price * item.quantity)}</span>
                                            </div>
                                            <div className="text-xs text-slate-500">x{item.quantity}</div>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            <div className="border-t border-slate-100 pt-3">
                                <div className="flex justify-between text-sm text-slate-500">
                                    <span>{COMMON.LABEL_SUBTOTAL}</span>
                                    <span>{formatCurrency(subtotal)}</span>
                                </div>
                                <div className="flex justify-between text-sm text-slate-500">
                                    <span>{COMMON.LABEL_SHIPPING_FEE}</span>
                                    <span>{formatCurrency(shippingFee)}</span>
                                </div>
                            </div>

                            <div className="flex justify-between items-center mt-4 pt-3 border-t border-slate-100">
                                <span className="font-medium">{COMMON.LABEL_TOTAL}</span>
                                <span className="text-lg font-extrabold text-indigo-500">{formatCurrency(total)}</span>
                            </div>
                        </aside>
                    )}
                </div>
            </div>
        </div>
    );
}
