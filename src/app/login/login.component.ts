import { Component } from '@angular/core';
import { AuthService, LoginRequest, LoginResponse } from '../auth.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
  username: string = '';
  password: string = '';
  errorMessage: string = '';
  isLoading: boolean = false;   // ✅ declare isLoading
 showPassword = false;

  constructor(private authService: AuthService) {}

  onLogin(): void {
    this.errorMessage = '';

    // ✅ simple client-side validation
    if (!this.username || !this.password) {
      this.errorMessage = 'Username and password are required.';
      return;
    }

    const request: LoginRequest = {
      username: this.username,
      password: this.password
    };

    this.isLoading = true;

    this.authService.login(request).subscribe({
      next: (response: LoginResponse) => {
        this.isLoading = false;

        if (!response.success) {
          this.errorMessage = response.message || 'Login failed.';
          return;
        }

        // ✅ Save session in AuthService (username + role)
        this.authService.setSession(
          response.userName || this.username,
          response.role
        );

        // Optionally clear the form
        this.username = '';
        this.password = '';
      },

      error: (err) => {
        this.isLoading = false;

        if (err.error && err.error.message) {
          // ✅ API sent a specific error message
          this.errorMessage = err.error.message;
        } else if (err.status === 401) {
          // ✅ Unauthorized without body
          this.errorMessage = 'Invalid username or password.';
        } else {
          // ✅ Network/server/unknown error
          this.errorMessage = 'Server is not responding. Please try again later.';
        }
      }
    });
  }
}
