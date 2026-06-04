import { Component, inject, signal, type OnInit } from '@angular/core';
import { Router, RouterLink } from '@angular/router';

import { Projekat } from '../../models/projekat';
import { ProjekatServices } from '../../services/projekat-services';
import { LoginServices } from '../../services/login-services';

@Component({
  selector: 'app-projekti',
  imports: [RouterLink],
  templateUrl: './projekti.html',
  styleUrl: './projekti.css'
})
export class Projekti implements OnInit {
  projekatService = inject(ProjekatServices);
  loginService = inject(LoginServices);
  router = inject(Router)
  projekti = signal<Projekat[]>([]);

  ngOnInit() {
    this.projekatService.getAll().subscribe(d => {
      this.projekti.set(d);
    });
  }
  
  logout(){
    this.loginService.logout();
    this.router.navigate(['/login']);
  }  
}