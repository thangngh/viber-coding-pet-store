# CUSTOMER VIEW – BUSINESS PROCESS & REQUIREMENTS (BA STANDARD)

> Phạm vi: Customer View cho hệ thống SaaS Pet E‑commerce (Multi‑tenant)
>
> Mục tiêu: Tài liệu này là **nguồn sự thật duy nhất (Single Source of Truth)** để:
>
> * Agent triển khai viber coding
> * Dev hiện thực hoá client
> * QA test theo nghiệp vụ
>
> Không bàn kỹ thuật server. Không bàn hạ tầng.

---

## 1. MỤC TIÊU NGHIỆP VỤ (BUSINESS GOALS)

1. Cho phép khách hàng **xem – mua – thanh toán – theo dõi đơn hàng** một cách đơn giản
2. Tối ưu trải nghiệm cho **mobile-first pet e-commerce**
3. Đảm bảo:

   * Minh bạch giá
   * Không gian lận client
   * Không phá luồng tiền
4. Chuẩn bị nền cho SEO, mở rộng marketing

---

## 2. ĐỐI TƯỢNG NGHIỆP VỤ (ACTORS)

### 2.1 Customer (Khách hàng)

* Không có role
* Không có permission
* Chỉ thao tác trên dữ liệu của chính mình

### 2.2 System (Hệ thống)

* Cung cấp dữ liệu sản phẩm, shop
* Tính toán giá cuối cùng
* Xử lý thanh toán (mock ở client)

---

## 3. PHẠM VI CHỨC NĂNG (FUNCTIONAL SCOPE)

### 3.1 Customer có thể

* Xem danh sách shop
* Xem trang shop
* Xem danh sách sản phẩm
* Xem chi tiết sản phẩm
* Thêm sản phẩm vào giỏ
* Checkout
* Thanh toán
* Xem đơn hàng
* Xem hóa đơn
* Quản lý hồ sơ cá nhân

### 3.2 Customer KHÔNG thể

* Quản lý shop
* Áp khuyến mãi client
* Chỉnh sửa đơn sau thanh toán
* Can thiệp logic giá

---

## 4. LUỒNG NGHIỆP VỤ CHÍNH (CORE BUSINESS FLOWS)

### 4.1 Luồng xem & mua hàng

```
Home
 → Shop Profile
 → Product List
 → Product Detail
 → Add to Cart
 → Cart
 → Checkout
 → Payment
 → Order Result
 → Order Detail
 → Invoice
```

Đặc điểm:

* Một chiều
* Không skip bước
* Không quay lại khi đã init payment

---

### 4.2 Luồng Checkout (Chi tiết)

#### Step 1: Thông tin giao hàng

* Nhập tên, số điện thoại, địa chỉ
* Validate realtime, không reset form

#### Step 2: Thanh toán

* Hiển thị tổng tiền cuối cùng
* Khách xác nhận thanh toán

#### Step 3: Kết quả

* Thành công → tạo order
* Thất bại → retry

---

## 5. QUY TẮC NGHIỆP VỤ (BUSINESS RULES)

### 5.1 Giá & Thanh toán

* Giá hiển thị chỉ mang tính tham khảo cho đến bước Payment
* Giá cuối cùng lấy từ hệ thống
* Client không tính toán business logic

### 5.2 Đơn hàng

* Đơn sau khi thanh toán là **read-only**
* Không cho sửa sản phẩm, giá, địa chỉ

### 5.3 Giỏ hàng

* Giỏ hàng là ý định mua, không giữ hàng
* Có thể thay đổi số lượng trước checkout

---

## 6. TRẢI NGHIỆM NGƯỜI DÙNG (UX REQUIREMENTS)

### 6.1 Nguyên tắc UX

* Ít bước
* Không bất ngờ
* Thấy trước khi trả tiền
* Không dọa lỗi kỹ thuật

### 6.2 UX bắt buộc

* Skeleton loading
* Disable action khi pending
* Error message tiếng người
* Empty state có hướng dẫn

---

## 7. VALIDATION & FORM

### 7.1 Nguyên tắc

* Validate sớm nhưng không gây khó chịu
* Không reset dữ liệu khi lỗi

### 7.2 Công cụ đề xuất

* react-hook-form
* schema validation (zod hoặc tương đương)

---

## 8. QUẢN LÝ TRẠNG THÁI (STATE MANAGEMENT)

Customer View chỉ cho phép:

* Auth state
* Cart state
* UI state

Không có:

* Role
* Permission
* Policy

---

## 9. CẤU TRÚC THƯ MỤC (STRUCTURE REQUIREMENT)

### 9.1 Quy ước tổng thể

* Page ≠ Component ≠ Hook
* Không import ngược tầng
* Không để logic nghiệp vụ trong UI

### 9.2 Cấu trúc thư mục bắt buộc

```
src/
├─ app/                 # Next.js App Router (pages)
│  ├─ (public)/
│  │  ├─ page.tsx
│  │  ├─ shop/
│  │  └─ product/
│  ├─ checkout/
│  └─ layout.tsx
│
├─ components/
│  ├─ ui/               # Button, Input, Modal, Skeleton
│  ├─ domain/           # ProductCard, CartItem, OrderSummary
│  └─ layout/           # Header, Footer, PageLayout
│
├─ hooks/
│  ├─ useCart.ts
│  └─ useAuth.ts
│
├─ services/
│  ├─ api/
│  └─ mock/
│
├─ store/
│  └─ cart.store.ts
│
├─ messages/            # Centralized text
│  ├─ common.ts
│  ├─ form.ts
│  └─ error.ts
│
├─ assets/
│  ├─ icons/
│  └─ images/
│
└─ utils/
   ├─ format.ts
   └─ price.ts
```

### 9.3 Rule import

* `app/` chỉ import từ components, hooks, services
* `components/` không import từ `app/`
* `services/` không import UI

---

## 10. YÊU CẦU PHI CHỨC NĂNG (NON-FUNCTIONAL)

### 10.1 Performance

* Lazy load page
* Không optimize sớm

### 10.2 SEO

* URL thân thiện
* Meta tag rõ ràng

### 10.3 Accessibility (mức cơ bản)

* Label cho input
* Button đúng semantic

---

## 10A. CÔNG NGHỆ BẮT BUỘC (TECHNOLOGY ENFORCEMENT)

### 10A.1 Framework & Core

* Framework: **Next.js (App Router)**
* Ngôn ngữ: **TypeScript (strict mode)**
* Rendering:

  * SSG / SSR cho public page
  * Client Component chỉ khi cần tương tác

### 10A.2 State & Form

* Form handling: **react-hook-form**
* Validation schema: **zod**
* Global state (nhẹ): **zustand hoặc tương đương**

### 10A.3 Styling & UI

* Styling: CSS Module hoặc Tailwind (chọn 1, không trộn)
* Không dùng UI framework nặng (MUI, AntD)

### 10A.4 Data & API

* Data fetching: fetch / axios tiêu chuẩn
* Client chỉ dùng mock API
* Không nhúng business logic tính giá

### 10A.5 Performance Rules

* React.memo: chỉ dùng cho component lặp nhiều
* useCallback/useMemo: chỉ dùng khi có lý do rõ ràng
* lazy(): chỉ áp dụng cho page-level

---

## 11. ENFORCEMENT RULES (KHÓA HỆ)

ENFORCEMENT RULES (KHÓA HỆ)

* Không import ngược tầng
* Giới hạn size file
* Không lẫn admin concept
* Nếu xuất hiện role/permission → STOP

---

## 12. ĐIỀU KIỆN HOÀN THÀNH (DEFINITION OF DONE)

* Luồng mua hàng chạy trơn
* Không lỗi khi retry payment
* Không hardcode message
* Không state ma
* Dev mới hiểu trong < 30 phút

---

## 13. GHI CHÚ CUỐI

Tài liệu này **không phải để sáng tạo**, mà để:

* Triển khai nhất quán
* Bảo trì dài hạn
* Ngăn hệ thống tự mục

Mọi thay đổi phải cập nhật tại đây trước khi code.
