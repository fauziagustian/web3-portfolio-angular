import { Component, inject } from '@angular/core';
import { WalletService } from '../../services/wallet';

@Component({
  selector: 'app-hero',
  imports: [],
  templateUrl: './hero.html',
  styleUrl: './hero.scss',
})
export class Hero {
  protected walletService = inject(WalletService);

  connect() {
    this.walletService.connectWallet();
  }
}
