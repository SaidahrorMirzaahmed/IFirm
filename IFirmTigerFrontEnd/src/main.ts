import './style.css'
import { OrdersTable } from './components/OrdersTable'
import { ExpyChatIntegration } from './components/ExpyChat'

const app = document.querySelector<HTMLDivElement>('#app')!;

// Create layout structure
app.innerHTML = `
  <div class="app-layout">
    <div class="orders-section">
      <div id="orders-container"></div>
    </div>
    <div class="chat-section">
      <div id="chat-container"></div>
    </div>
  </div>
`;

// Initialize Orders Table
const ordersContainer = document.getElementById('orders-container')!;
const ordersTable = new OrdersTable(ordersContainer);
ordersTable.init();

// Initialize Expy Chat
const chatContainer = document.getElementById('chat-container')!;
const expyChat = new ExpyChatIntegration(chatContainer);
expyChat.init();
