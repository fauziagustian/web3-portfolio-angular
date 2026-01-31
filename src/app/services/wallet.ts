import { Injectable, signal } from '@angular/core';
import { Connection, PublicKey, clusterApiUrl, LAMPORTS_PER_SOL } from '@solana/web3.js';

// Define the window interface to include solana
declare global {
  interface Window {
    solana?: any;
  }
}

export interface TokenBalance {
  mint: string;
  amount: number;
  decimals: number;
  symbol?: string; // Optional, as we might not have metadata
}

@Injectable({
  providedIn: 'root',
})
export class WalletService {
  readonly walletAddress = signal<string | null>(null);
  readonly solBalance = signal<number>(0);
  readonly tokenBalances = signal<TokenBalance[]>([]);

  private connection: Connection;

  constructor() {
    this.connection = new Connection(clusterApiUrl('devnet'), 'confirmed');
    this.checkIfWalletIsConnected();
  }

  async connectWallet() {
    try {
      const { solana } = window;

      if (solana && solana.isPhantom) {
        const response = await solana.connect();
        const publicKey = response.publicKey.toString();
        this.walletAddress.set(publicKey);
        console.log('Connected with Public Key:', publicKey);
        this.fetchBalances(publicKey);
      } else {
        alert('Phantom wallet not found! Please install it.');
        window.open('https://phantom.app/', '_blank');
      }
    } catch (error) {
      console.error(error);
    }
  }

  async disconnectWallet() {
    try {
      const { solana } = window;
      if (solana && solana.isPhantom) {
        await solana.disconnect();
        this.walletAddress.set(null);
        this.solBalance.set(0);
        this.tokenBalances.set([]);
      }
    } catch (error) {
      console.error(error);
    }
  }

  private async checkIfWalletIsConnected() {
    try {
      const { solana } = window;
      if (solana && solana.isPhantom) {
        // Eagerly connect if trusted (previously connected)
        const response = await solana.connect({ onlyIfTrusted: true });
        const publicKey = response.publicKey.toString();
        this.walletAddress.set(publicKey);
        this.fetchBalances(publicKey);
      }
    } catch (error) {
      // User has not connected before or wallet is locked
      // No need to log error here as it's expected for new users
    }
  }

  private async fetchBalances(publicKeyString: string) {
    try {
      const publicKey = new PublicKey(publicKeyString);

      // Fetch SOL Balance
      const balance = await this.connection.getBalance(publicKey);
      this.solBalance.set(balance / LAMPORTS_PER_SOL);

      // Fetch SPL Token Accounts
      const tokenAccounts = await this.connection.getParsedTokenAccountsByOwner(publicKey, {
        programId: new PublicKey('TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA'),
      });

      const tokens: TokenBalance[] = tokenAccounts.value.map((accountInfo) => {
        const parsedInfo = accountInfo.account.data.parsed.info;
        return {
          mint: parsedInfo.mint,
          amount: parsedInfo.tokenAmount.uiAmount,
          decimals: parsedInfo.tokenAmount.decimals,
        };
      }).filter(t => t.amount > 0); // Only show tokens with balance

      this.tokenBalances.set(tokens);

    } catch (error) {
      console.error('Error fetching balances:', error);
    }
  }
}
