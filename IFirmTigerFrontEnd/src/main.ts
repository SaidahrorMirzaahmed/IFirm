import './style.css'
import { OrdersTable } from './components/OrdersTable'

const app = document.querySelector<HTMLDivElement>('#app')!;

// Initialize Orders Table
const ordersTable = new OrdersTable(app);
ordersTable.init();
