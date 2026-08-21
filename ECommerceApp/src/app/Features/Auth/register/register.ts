import { Component, signal, WritableSignal } from '@angular/core';
import { AbstractControl, FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthService } from '../../../Core/services/Auth/auth-service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-register',
  imports: [ReactiveFormsModule],
  templateUrl: './register.html',
  styleUrl: './register.css',
})
export class Register {
  isLoading:WritableSignal<boolean> = signal(false);
  apiErrors:WritableSignal<string[]> = signal([]);
  constructor(
    private readonly authService:AuthService,
    private readonly router:Router
  ){}
  registerForm:FormGroup = new FormGroup({
    userName : new FormControl('',[Validators.required,Validators.minLength(3),Validators.maxLength(50)]),
    email : new FormControl('',[Validators.required,Validators.email]),
    phoneNumber : new FormControl('',[Validators.required,Validators.pattern(/^01[0125][0-9]{8}$/)]),
    password : new FormControl('',[Validators.required,Validators.pattern(/^(?=.*\d)(?=.*[a-z])(?=.*[A-Z]).{8,}$/)]),
    confirmPassword : new FormControl('',[Validators.required]),
  },{validators : this.confirmPassword});
  get formControls(){
    return this.registerForm.controls;
  }
  confirmPassword(group:AbstractControl){
    const pass = group.get("password")?.value;
    const confPass = group.get("confirmPassword")?.value;
    if(pass === confPass){
      return null;
    }else{
      return {mismatch : true}
    }
  }
  handleRegister():void{
    if(this.registerForm.valid){
      this.isLoading.set(true);
      const {confirmPassword , ...model} = this.registerForm.value;
      this.authService.signUp(model).subscribe({
        next: (res) => {
          this.isLoading.set(false);
          this.router.navigate(['/login']);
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
      this.registerForm.markAllAsTouched();
    }

  }
}
