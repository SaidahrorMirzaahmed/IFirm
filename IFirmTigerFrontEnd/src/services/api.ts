import type { Order, PagedResult } from '../models/Order';

const API_BASE_URL = 'https://localhost:7117/api';

export class OrdersAPI {
  static async getOrders(page: number = 1, pageSize: number = 10): Promise<PagedResult<Order>> {
    try {
      const response = await fetch(
        `${API_BASE_URL}/Orders?page=${page}&pageSize=${pageSize}`,
        {
          method: 'GET',
          headers: {
            'accept': 'text/plain',
          },
        }
      );

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      return data;
    } catch (error) {
      console.error('Error fetching orders:', error);
      throw error;
    }
  }
}

