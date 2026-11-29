import { Component, HostListener, inject, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CompanyService } from './services/company.service';

export type ColorMode = 'dark' | 'light';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  readonly company = inject(CompanyService);
  readonly menuOpen = signal(false);
  readonly colorMode = signal<ColorMode>('dark');
  readonly isSticky = signal(false);

  constructor() {
    document.documentElement.setAttribute('data-mode', this.colorMode());
  }

  @HostListener('window:scroll')
  onScroll(): void {
    this.isSticky.set(window.scrollY > 40);
  }

  setMode(mode: ColorMode): void {
    this.colorMode.set(mode);
    document.documentElement.setAttribute('data-mode', mode);
  }

  toggleMenu(): void {
    this.menuOpen.update((v) => !v);
  }

  closeMenu(): void {
    this.menuOpen.set(false);
  }

  scrollTo(id: string): void {
    this.closeMenu();
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  }

  scrollToTop(): void {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}
