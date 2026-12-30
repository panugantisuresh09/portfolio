import { Component, signal } from '@angular/core';
import { portfolio } from './portfolio.data';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
})
export class App {
  protected readonly portfolio = portfolio;
  protected readonly menuOpen = signal(false);

  protected toggleMenu(): void {
    this.menuOpen.update((open) => !open);
  }

  protected closeMenu(): void {
    this.menuOpen.set(false);
  }
}
