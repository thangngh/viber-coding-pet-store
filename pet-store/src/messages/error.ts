// Error Messages - User-friendly error text (no technical jargon)
export const ERROR = {
  // Generic Errors
  GENERIC: 'Đã có lỗi xảy ra, vui lòng thử lại',
  NETWORK: 'Không thể kết nối đến máy chủ, vui lòng kiểm tra mạng',
  TIMEOUT: 'Yêu cầu quá lâu, vui lòng thử lại',

  // Auth Errors
  AUTH_REQUIRED: 'Vui lòng đăng nhập để tiếp tục',
  AUTH_INVALID: 'Thông tin đăng nhập không chính xác',
  AUTH_EXPIRED: 'Phiên đăng nhập đã hết hạn, vui lòng đăng nhập lại',

  // Cart Errors
  CART_EMPTY: 'Giỏ hàng trống',
  CART_ITEM_NOT_FOUND: 'Sản phẩm không tồn tại trong giỏ hàng',
  CART_PRODUCT_UNAVAILABLE: 'Sản phẩm hiện không khả dụng',
  CART_STOCK_EXCEEDED: 'Số lượng vượt quá hàng có sẵn',
  CART_DIFFERENT_SHOP: 'Chỉ có thể mua sản phẩm từ một cửa hàng trong mỗi đơn hàng',

  // Order Errors
  ORDER_NOT_FOUND: 'Không tìm thấy đơn hàng',
  ORDER_CREATE_FAILED: 'Không thể tạo đơn hàng, vui lòng thử lại',
  ORDER_PAYMENT_FAILED: 'Thanh toán không thành công, vui lòng thử lại',

  // Product Errors
  PRODUCT_NOT_FOUND: 'Sản phẩm không tồn tại',
  PRODUCT_OUT_OF_STOCK: 'Sản phẩm đã hết hàng',

  // Shop Errors
  SHOP_NOT_FOUND: 'Cửa hàng không tồn tại',
  SHOP_CLOSED: 'Cửa hàng tạm ngừng hoạt động',

  // Checkout Errors
  CHECKOUT_INVALID_ADDRESS: 'Địa chỉ giao hàng không hợp lệ',
  CHECKOUT_SHIPPING_UNAVAILABLE: 'Không hỗ trợ giao hàng đến địa chỉ này',
} as const;

export type ErrorMessageKey = keyof typeof ERROR;
