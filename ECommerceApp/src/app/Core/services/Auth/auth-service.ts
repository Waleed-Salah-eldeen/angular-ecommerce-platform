import { HttpClient } from '@angular/common/http';
import { computed, Injectable, signal } from '@angular/core';
import { Router } from '@angular/router';
import { jwtDecode } from 'jwt-decode';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  userData = signal<any>(null);
  userName = computed(() => {
    const user = this.userData();
    return user ? user['userName'] : ""
  });


  constructor(private readonly httpClient: HttpClient, private readonly router:Router) { this.saveUserData()}

  signUp(data: object): Observable<any>{
    return this.httpClient.post("https://localhost:44396/api/Account/register", data)
  }
  signIn(data: object): Observable<any>{
    return this.httpClient.post("https://localhost:44396/api/Account/login", data)
  }
  logout() {
    localStorage.removeItem("myToken");
    this.userData.set(null);
    this.router.navigate(["/login"])
  }
  saveUserData(): void {
    const userToken = localStorage.getItem("myToken");
    if (userToken) {
      try {
        const decoded = jwtDecode(userToken);
        this.userData.set(decoded);
      }
      catch (error){
        this.logout();
      }
    }
  }

}
