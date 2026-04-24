import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ThemeService {

  private readonly THEME_KEY = 'app-theme';

  setTheme(theme: 'dark' | 'light') {
    document.body.setAttribute('data-theme', theme);
    localStorage.setItem(this.THEME_KEY, theme);
  }

  toggleTheme() {
    const current = this.getTheme();
    this.setTheme(current === 'dark' ? 'light' : 'dark');
  }

  getTheme(): 'dark' | 'light' {
    return (localStorage.getItem(this.THEME_KEY) as any) || 'dark';
  }

  initTheme() {
    this.setTheme(this.getTheme());
  }
}
