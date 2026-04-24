import { Component, OnInit } from '@angular/core';
import { AuthService } from './auth.service';
import { ThemeService } from './theme.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements OnInit {

  constructor(
    public authService: AuthService,
    private themeService: ThemeService
  ) {}

  ngOnInit(): void {
    this.themeService.initTheme();   // ✅ load saved dark/light mode
  }

  onLogout() {
    this.authService.logout();
  }

  toggleTheme() {
    this.themeService.toggleTheme(); // ✅ required by header button
  }
}
