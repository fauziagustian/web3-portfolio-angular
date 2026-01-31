import { Component, inject } from '@angular/core';
import { WalletService } from '../../services/wallet';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-portfolio',
  imports: [CommonModule],
  templateUrl: './portfolio.html',
  styleUrl: './portfolio.scss',
})
export class Portfolio {
  protected walletService = inject(WalletService);
}
