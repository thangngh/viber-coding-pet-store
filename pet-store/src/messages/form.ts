// Form Messages - Validation and form-related text
export const FORM = {
  // Labels
  LABEL_FULLNAME: 'Họ và tên',
  LABEL_PHONE: 'Số điện thoại',
  LABEL_EMAIL: 'Email',
  LABEL_PASSWORD: 'Mật khẩu',
  LABEL_ADDRESS: 'Địa chỉ',
  LABEL_CITY: 'Tỉnh/Thành phố',
  LABEL_DISTRICT: 'Quận/Huyện',
  LABEL_WARD: 'Phường/Xã',
  LABEL_NOTE: 'Ghi chú',

  // Placeholders
  PLACEHOLDER_FULLNAME: 'Nhập họ và tên người nhận',
  PLACEHOLDER_PHONE: 'Nhập số điện thoại',
  PLACEHOLDER_EMAIL: 'Nhập email',
  PLACEHOLDER_PASSWORD: 'Nhập mật khẩu',
  PLACEHOLDER_ADDRESS: 'Nhập địa chỉ cụ thể',
  PLACEHOLDER_CITY: 'Chọn tỉnh/thành phố',
  PLACEHOLDER_DISTRICT: 'Chọn quận/huyện',
  PLACEHOLDER_WARD: 'Chọn phường/xã',
  PLACEHOLDER_NOTE: 'Ghi chú cho đơn hàng (không bắt buộc)',
  PLACEHOLDER_SEARCH: 'Tìm kiếm sản phẩm...',

  // Validation Messages
  REQUIRED: 'Vui lòng nhập trường này',
  REQUIRED_FIELD: (field: string) => `Vui lòng nhập ${field}`,
  INVALID_EMAIL: 'Email không hợp lệ',
  INVALID_PHONE: 'Số điện thoại không hợp lệ',
  MIN_LENGTH: (min: number) => `Tối thiểu ${min} ký tự`,
  MAX_LENGTH: (max: number) => `Tối đa ${max} ký tự`,
  PASSWORD_WEAK: 'Mật khẩu quá yếu',
  PHONE_FORMAT: 'Số điện thoại phải có 10-11 số',
} as const;

export type FormMessageKey = keyof typeof FORM;
