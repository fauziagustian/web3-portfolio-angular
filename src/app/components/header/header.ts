import { Component, inject } from '@angular/core';
import { WalletService } from '../../services/wallet';

@Component({
  selector: 'app-header',
  imports: [],
  templateUrl: './header.html',
  styleUrl: './header.scss',
})
export class Header {
  protected walletService = inject(WalletService);

  connect() {
    this.walletService.connectWallet();
  }

  disconnect() {
    this.walletService.disconnectWallet();
  }

  get truncatedAddress() {
    const address = this.walletService.walletAddress();
    if (!address) return '';
    return `${address.slice(0, 4)}...${address.slice(-4)}`;
  }
}
