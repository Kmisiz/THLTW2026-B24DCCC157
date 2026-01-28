export interface ProductItem {
  id: number;
  name: string;
  category: string;
  price: number;
  quantity: number;
}

export interface OrderProduct {
  productId: number;
  name: string;
  quantity: number;
  price: number;
}

export interface OrderItem {
  id: string;
  customerName: string;
  customerPhone: string;
  customerAddress: string;
  products: OrderProduct[];
  totalAmount: number;
  status: 'Chờ xử lý' | 'Đang giao' | 'Hoàn thành' | 'Đã hủy';
  stockDeducted?: boolean;
  createdAt: string;
}
