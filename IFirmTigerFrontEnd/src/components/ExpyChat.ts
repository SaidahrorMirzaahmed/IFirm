import { ExpyChat, createConversationUUID, PersistenceType } from '@wk/fab-expy-sdk';
import '@wk/fab-expy-sdk/style.css';
import { getExpyProxyUrl } from '../config';

export class ExpyChatIntegration {
  private container: HTMLElement;
  private expyChat: ExpyChat | null = null;

  constructor(container: HTMLElement) {
    this.container = container;
  }

  /**
   * Initialize the Expy Chat component following official recipe
   * Reference: https://docs.example.com/chat-basic-integration
   */
  async init() {
    try {
      // Get the backend proxy URL
      const proxyUrl = getExpyProxyUrl();
      
      console.log('Initializing Expy Chat with proxy:', proxyUrl);

      // Configure ExpyChat following the official documentation
      this.expyChat = new ExpyChat({
        proxy: {
          baseUrl: proxyUrl,
        },
        chat: {
          conversationId: createConversationUUID(),
          uiConfig: {},
        },
        agent: {
          expyId: 'a-ifirm-fab-expy-chat-agent',
          source: 'iifirm-poc-tiger',
          persistenceType: PersistenceType.NONE,
        },
      });

      // Render the chat to the container
      this.expyChat.render(this.container);
      
      console.log('Expy Chat initialized successfully');
    } catch (error) {
      console.error('Failed to initialize Expy Chat:', error);
      this.showError(error as Error);
    }
  }

  /**
   * Show error message in the container
   */
  private showError(error: Error) {
    this.container.innerHTML = `
      <div class="expy-chat-error">
        <h3>Failed to load chat</h3>
        <p>${error.message}</p>
        <button id="retry-chat-btn" class="btn-retry">Retry</button>
      </div>
    `;

    const retryBtn = this.container.querySelector('#retry-chat-btn');
    retryBtn?.addEventListener('click', () => this.init());
  }

  /**
   * Destroy the chat instance
   */
  destroy() {
    // Clean up the container
    this.container.innerHTML = '';
    this.expyChat = null;
  }
}

