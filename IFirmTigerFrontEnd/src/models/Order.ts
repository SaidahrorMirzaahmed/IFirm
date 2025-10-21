export interface Order {
  id?: number;
  orderNumber?: string;
  customerName?: string;
  orderDate?: string;
  totalAmount?: number;
  status?: string;
  // Add other properties based on your Order model
  [key: string]: any; // Allow for additional properties
}

export interface PagedResult<T> {
  data: T[];
  page: number;
  pageSize: number;
  totalCount: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
}

