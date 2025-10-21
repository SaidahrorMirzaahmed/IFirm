import type { Order, PagedResult } from '../models/Order';
import { OrdersAPI } from '../services/api';

export class OrdersTable {
  private container: HTMLElement;
  private currentPage: number = 1;
  private pageSize: number = 10;
  private pagedResult: PagedResult<Order> | null = null;

  constructor(container: HTMLElement) {
    this.container = container;
  }

  async init() {
    await this.loadOrders();
  }

  private async loadOrders() {
    try {
      this.showLoading();
      this.pagedResult = await OrdersAPI.getOrders(this.currentPage, this.pageSize);
      this.render();
    } catch (error) {
      this.showError(error as Error);
    }
  }

  private showLoading() {
    this.container.innerHTML = `
      <div class="loading">
        <div class="loading-spinner"></div>
        <p>Loading orders...</p>
      </div>
    `;
  }

  private showError(error: Error) {
    this.container.innerHTML = `
      <div class="error">
        <h2>Error Loading Orders</h2>
        <p>${error.message}</p>
        <button id="retry-btn" class="btn-retry">Retry</button>
      </div>
    `;

    const retryBtn = this.container.querySelector('#retry-btn');
    retryBtn?.addEventListener('click', () => this.loadOrders());
  }

  private render() {
    if (!this.pagedResult) return;

    const { data, page, pageSize, totalCount, totalPages, hasNextPage, hasPreviousPage } = this.pagedResult;

    this.container.innerHTML = `
      <div class="orders-container">
        <div class="orders-header">
          <h1>📦 Orders Management</h1>
          <div class="stats">
            <span>Total Orders: ${totalCount}</span>
            <span> Page ${page} of ${totalPages}</span>
          </div>
        </div>

        <div class="table-container">
          <table class="orders-table">
            <thead>
              <tr>
                ${this.renderTableHeaders(data[0] || {})}
              </tr>
            </thead>
            <tbody>
              ${data.length > 0 ? data.map(order => this.renderOrderRow(order)).join('') : '<tr><td colspan="100%">No orders found</td></tr>'}
            </tbody>
          </table>
        </div>

        <div class="pagination">
          <button 
            id="prev-btn" 
            class="btn-pagination" 
            ${!hasPreviousPage ? 'disabled' : ''}
          >
            ← Previous
          </button>
          
          <div class="page-info">
            <span>Page ${page} of ${totalPages}</span>
            <span class="page-size-info">(${pageSize} items per page)</span>
          </div>
          
          <button 
            id="next-btn" 
            class="btn-pagination" 
            ${!hasNextPage ? 'disabled' : ''}
          >
            Next →
          </button>
        </div>
      </div>
    `;

    this.attachEventListeners();
  }

  private renderTableHeaders(sampleOrder: Order): string {
    if (!sampleOrder || Object.keys(sampleOrder).length === 0) {
      return '<th>ID</th><th>Order Number</th><th>Customer</th><th>Date</th><th>Amount</th><th>Status</th>';
    }

    return Object.keys(sampleOrder)
      .map(key => `<th>${this.formatHeaderName(key)}</th>`)
      .join('');
  }

  private renderOrderRow(order: Order): string {
    const values = Object.entries(order).map(([key, value]) => {
      return `<td>${this.formatValue(key, value)}</td>`;
    }).join('');

    return `<tr>${values}</tr>`;
  }

  private formatHeaderName(key: string): string {
    // Convert camelCase to Title Case
    return key
      .replace(/([A-Z])/g, ' $1')
      .replace(/^./, str => str.toUpperCase())
      .trim();
  }

  private formatValue(key: string, value: any): string {
    if (value === null || value === undefined) {
      return '-';
    }

    // Format status with badges
    if (key.toLowerCase().includes('status') && typeof value === 'string') {
      const statusClass = this.getStatusClass(value);
      return `<span class="status-badge ${statusClass}">${value}</span>`;
    }

    // Format dates
    if (key.toLowerCase().includes('date') && typeof value === 'string') {
      try {
        const date = new Date(value);
        return date.toLocaleDateString() + ' ' + date.toLocaleTimeString();
      } catch {
        return value;
      }
    }

    // Format currency
    if (key.toLowerCase().includes('amount') || key.toLowerCase().includes('price') || key.toLowerCase().includes('total')) {
      if (typeof value === 'number') {
        return '$' + value.toFixed(2);
      }
    }

    return String(value);
  }

  private getStatusClass(status: string): string {
    const statusLower = status.toLowerCase().replace(/\s+/g, '-');
    
    if (statusLower.includes('pending') || statusLower.includes('awaiting')) {
      return 'status-pending';
    }
    if (statusLower.includes('completed') || statusLower.includes('delivered') || statusLower.includes('shipped')) {
      return 'status-completed';
    }
    if (statusLower.includes('cancel') || statusLower.includes('failed') || statusLower.includes('rejected')) {
      return 'status-cancelled';
    }
    if (statusLower.includes('processing') || statusLower.includes('progress') || statusLower.includes('preparing')) {
      return 'status-processing';
    }
    
    return 'status-pending'; // default
  }

  private attachEventListeners() {
    const prevBtn = this.container.querySelector('#prev-btn');
    const nextBtn = this.container.querySelector('#next-btn');

    prevBtn?.addEventListener('click', () => {
      if (this.pagedResult?.hasPreviousPage) {
        this.currentPage--;
        this.loadOrders();
      }
    });

    nextBtn?.addEventListener('click', () => {
      if (this.pagedResult?.hasNextPage) {
        this.currentPage++;
        this.loadOrders();
      }
    });
  }

  public setPageSize(size: number) {
    this.pageSize = size;
    this.currentPage = 1;
    this.loadOrders();
  }

  public refresh() {
    this.loadOrders();
  }
}

