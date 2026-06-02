import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { LoginServices } from '../../services/login-services';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-login-forma',
  imports: [ReactiveFormsModule, MatCardModule, MatButtonModule],
  templateUrl: './login-forma.html',
  styleUrl: './login-forma.css',
})
export class LoginForma {
  router = inject(Router);
  fb = inject(FormBuilder);
  loginService = inject(LoginServices);

  forma = this.fb.group({
    username: this.fb.control('', Validators.required),
    password: this.fb.control('', Validators.required)
  });

  erorPoruka = signal('');

  onSubmit() {
    this.erorPoruka.set("");
    const username = this.forma.value.username;
    const password = this.forma.value.password;
    if (username && password) {
      this.loginService.login(username, password).subscribe({
        next: () => {
          this.erorPoruka.set('');
          this.router.navigate(['/projekti']);
        },
        error: () => {
          this.erorPoruka.set('Neuspesna prijava, proverite vase podatke.');
        }
      });
    } 
  }
}