import { Component, HostListener, inject } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from "@angular/router";
import { AuthService } from '../../../Core/services/Auth/auth-service';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar{
  authservice = inject(AuthService);
  private router = inject(Router);

  isScrolled = false;
  cartCount = 0;
   
  @HostListener('window:scroll')
  onScroll() {
    this.isScrolled = window.scrollY > 20;
  }

  getInitial(): string {
    const name = this.authservice.userName()?.trim();
    return name ? name.charAt(0).toUpperCase() : '?';
  }

  logout() {
    this.authservice.logout();
    this.router.navigate(['/home']);
  }
}
