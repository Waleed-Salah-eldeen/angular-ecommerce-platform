import { Component, signal, WritableSignal } from '@angular/core';
import { AbstractControl, FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthService } from '../../../Core/services/Auth/auth-service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  isLoading:WritableSignal<boolean> = signal(false);
  apiErrors:WritableSignal<string[]> = signal([]);
  constructor(
    private readonly authService:AuthService,
    private readonly router:Router
  ){}
  loginForm:FormGroup = new FormGroup({
    email : new FormControl('',[Validators.required,Validators.email]),
    password : new FormControl('',[Validators.required]),
  });
  get formControls(){
    return this.loginForm.controls;
  }
  handleLogin():void{
    if (this.loginForm.valid) {
          console.log('LOGIN FORM:', this.loginForm.value);

      this.isLoading.set(true);
      this.authService.signIn(this.loginForm.value).subscribe({
        next: (res) => {
          this.isLoading.set(false);
          this.apiErrors.set([]);
          localStorage.setItem("myToken", res.token);
          this.authService.saveUserData();
          this.router.navigate(["/home"]);
        },
        error : (err) => {
          this.isLoading.set(false);
          if(err.error.errors){
            this.apiErrors.set(err.error.errors)
          }else{
            this.apiErrors.set(['something went wrong..']);
          }
          console.log(err)
        }
      })
    }else{
      this.loginForm.markAllAsTouched();
    }

  }
}
