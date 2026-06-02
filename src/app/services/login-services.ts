import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { tap } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class LoginServices {
  http = inject(HttpClient);

  token = "";
  payload: any = {};

  login(username: string, password: string) {
    return this.http.post<any>('http://localhost:3000/login', {
      username,
      password,
    }).pipe(
      tap(d => {
        this.token = d['token'];
        this.payload = JSON.parse(atob(this.token.split('.')[1]));

        localStorage.setItem('token', this.token);
        localStorage.setItem('user', JSON.stringify(this.payload));
      })
    );
  }

  logout() {
    this.token = '';
    this.payload = {};

    localStorage.removeItem('token');
    localStorage.removeItem('user');
  }

 

  
}