// Common Messages - Centralized text for i18n and maintenance
export const COMMON = {
  // Navigation
  NAV_HOME: 'Trang chủ',
  NAV_SHOPS: 'Cửa hàng',
  NAV_CART: 'Giỏ hàng',
  NAV_ORDERS: 'Đơn hàng',
  NAV_PROFILE: 'Tài khoản',

  // Actions
  ACTION_ADD_TO_CART: 'Thêm vào giỏ',
  ACTION_BUY_NOW: 'Mua ngay',
  ACTION_CHECKOUT: 'Thanh toán',
  ACTION_CONTINUE_SHOPPING: 'Tiếp tục mua sắm',
  ACTION_VIEW_DETAILS: 'Xem chi tiết',
  ACTION_VIEW_ALL: 'Xem tất cả',
  ACTION_CONFIRM: 'Xác nhận',
  ACTION_CANCEL: 'Hủy',
  ACTION_BACK: 'Quay lại',
  ACTION_RETRY: 'Thử lại',

  // Labels
  LABEL_PRICE: 'Giá',
  LABEL_QUANTITY: 'Số lượng',
  LABEL_TOTAL: 'Tổng cộng',
  LABEL_SUBTOTAL: 'Tạm tính',
  LABEL_SHIPPING_FEE: 'Phí vận chuyển',
  LABEL_DISCOUNT: 'Giảm giá',
  LABEL_ITEMS: 'sản phẩm',
  LABEL_IN_STOCK: 'Còn hàng',
  LABEL_OUT_OF_STOCK: 'Hết hàng',
  LABEL_SOLD: 'Đã bán',
  LABEL_RATING: 'Đánh giá',
  LABEL_REVIEWS: 'nhận xét',

  // Status
  STATUS_LOADING: 'Đang tải...',
  STATUS_SUCCESS: 'Thành công',
  STATUS_FAILED: 'Thất bại',

  // Order Status
  ORDER_STATUS_PENDING: 'Chờ xác nhận',
  ORDER_STATUS_CONFIRMED: 'Đã xác nhận',
  ORDER_STATUS_PROCESSING: 'Đang xử lý',
  ORDER_STATUS_SHIPPED: 'Đang giao',
  ORDER_STATUS_DELIVERED: 'Đã giao',
  ORDER_STATUS_CANCELLED: 'Đã hủy',

  // Payment
  PAYMENT_COD: 'Thanh toán khi nhận hàng',
  PAYMENT_BANK: 'Chuyển khoản ngân hàng',
  PAYMENT_CARD: 'Thẻ tín dụng',

  // Currency
  CURRENCY: '₫',
} as const;

export type CommonMessageKey = keyof typeof COMMON;
