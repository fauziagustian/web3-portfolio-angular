import { Component, inject, signal } from '@angular/core';
import { Header } from './components/header/header';
import { Hero } from './components/hero/hero';
import { Features } from './components/features/features';
import { Footer } from './components/footer/footer';
import { Portfolio } from './components/portfolio/portfolio';
import { WalletService } from './services/wallet';

@Component({
  selector: 'app-root',
  imports: [Header, Hero, Features, Footer, Portfolio],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('landing-page');
  protected walletService = inject(WalletService);
}
