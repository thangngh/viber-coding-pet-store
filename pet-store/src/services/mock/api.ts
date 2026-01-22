import type { Shop, Product, Order, ShippingInfo, ApiResponse, PaginatedResponse } from '@/types';
import {
  MOCK_SHOPS,
  MOCK_PRODUCTS,
  MOCK_ORDERS,
  getMockProductById,
  getMockShopById,
  getMockShopBySlug,
  getMockProductsByShopId
} from './data';

// Simulate network delay
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

// Mock API Service
export const mockApi = {
  // Shops
  async getShops(): Promise<ApiResponse<Shop[]>> {
    await delay(500);
    return {
      success: true,
      data: MOCK_SHOPS,
    };
  },

  async getShopBySlug(slug: string): Promise<ApiResponse<Shop | null>> {
    await delay(300);
    const shop = getMockShopBySlug(slug);
    return {
      success: !!shop,
      data: shop || null,
      message: shop ? undefined : 'Cửa hàng không tồn tại',
    };
  },

  async getShopById(id: string): Promise<ApiResponse<Shop | null>> {
    await delay(300);
    const shop = getMockShopById(id);
    return {
      success: !!shop,
      data: shop || null,
      message: shop ? undefined : 'Cửa hàng không tồn tại',
    };
  },

  // Products
  async getProducts(params?: {
    shopId?: string;
    petType?: string;
    category?: string;
    search?: string;
    page?: number;
    pageSize?: number;
  }): Promise<ApiResponse<PaginatedResponse<Product>>> {
    await delay(400);

    let filtered = [...MOCK_PRODUCTS];

    if (params?.shopId) {
      filtered = filtered.filter(p => p.shopId === params.shopId);
    }
    if (params?.petType) {
      filtered = filtered.filter(p => p.petType === params.petType);
    }
    if (params?.category) {
      filtered = filtered.filter(p => p.category === params.category);
    }
    if (params?.search) {
      const searchLower = params.search.toLowerCase();
      filtered = filtered.filter(p =>
        p.name.toLowerCase().includes(searchLower) ||
        p.description.toLowerCase().includes(searchLower)
      );
    }

    const page = params?.page || 1;
    const pageSize = params?.pageSize || 12;
    const start = (page - 1) * pageSize;
    const items = filtered.slice(start, start + pageSize);

    return {
      success: true,
      data: {
        items,
        total: filtered.length,
        page,
        pageSize,
        totalPages: Math.ceil(filtered.length / pageSize),
      },
    };
  },

  async getProductById(id: string): Promise<ApiResponse<Product | null>> {
    await delay(300);
    const product = getMockProductById(id);
    return {
      success: !!product,
      data: product || null,
      message: product ? undefined : 'Sản phẩm không tồn tại',
    };
  },

  async getShopProducts(shopId: string): Promise<ApiResponse<Product[]>> {
    await delay(400);
    const products = getMockProductsByShopId(shopId);
    return {
      success: true,
      data: products,
    };
  },

  // Orders
  async createOrder(data: {
    items: Array<{ productId: string; quantity: number }>;
    shippingInfo: ShippingInfo;
    paymentMethod: string;
  }): Promise<ApiResponse<Order>> {
    await delay(1000);

    // Validate items
    const orderItems = data.items.map(item => {
      const product = getMockProductById(item.productId);
      if (!product) throw new Error('Sản phẩm không tồn tại');
      return {
        productId: product.id,
        productName: product.name,
        productImage: product.image,
        price: product.price,
        quantity: item.quantity,
      };
    });

    const subtotal = orderItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const shippingFee = 30000; // Fixed shipping fee for mock

    const newOrder: Order = {
      id: `order-${Date.now()}`,
      orderNumber: `PS${new Date().toISOString().slice(2, 10).replace(/-/g, '')}${String(MOCK_ORDERS.length + 1).padStart(3, '0')}`,
      shopId: getMockProductById(data.items[0].productId)?.shopId || '',
      shopName: getMockShopById(getMockProductById(data.items[0].productId)?.shopId || '')?.name || '',
      items: orderItems,
      shippingInfo: data.shippingInfo,
      subtotal,
      shippingFee,
      total: subtotal + shippingFee,
      status: 'pending',
      paymentMethod: data.paymentMethod as 'cod' | 'bank_transfer' | 'credit_card',
      paymentStatus: 'pending',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    MOCK_ORDERS.push(newOrder);

    return {
      success: true,
      data: newOrder,
    };
  },

  async getOrders(): Promise<ApiResponse<Order[]>> {
    await delay(500);
    return {
      success: true,
      data: MOCK_ORDERS,
    };
  },

  async getOrderById(id: string): Promise<ApiResponse<Order | null>> {
    await delay(300);
    const order = MOCK_ORDERS.find(o => o.id === id);
    return {
      success: !!order,
      data: order || null,
      message: order ? undefined : 'Đơn hàng không tồn tại',
    };
  },

  // Payment (Mock)
  async processPayment(orderId: string): Promise<ApiResponse<{ success: boolean }>> {
    await delay(1500);

    const orderIndex = MOCK_ORDERS.findIndex(o => o.id === orderId);
    if (orderIndex === -1) {
      return {
        success: false,
        data: { success: false },
        message: 'Đơn hàng không tồn tại',
      };
    }

    // Simulate 90% success rate
    const isSuccess = Math.random() > 0.1;

    if (isSuccess) {
      MOCK_ORDERS[orderIndex].paymentStatus = 'paid';
      MOCK_ORDERS[orderIndex].status = 'confirmed';
      MOCK_ORDERS[orderIndex].updatedAt = new Date().toISOString();
    }

    return {
      success: isSuccess,
      data: { success: isSuccess },
      message: isSuccess ? 'Thanh toán thành công' : 'Thanh toán thất bại, vui lòng thử lại',
    };
  },
};
