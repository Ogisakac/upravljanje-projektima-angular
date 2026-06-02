import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Projekat } from '../models/projekat';

@Injectable({
  providedIn: 'root',
})
export class ProjekatServices {
  http = inject(HttpClient);
  apiUrl = "http://localhost:3000/projekti";

  getAll(){
    return this.http.get<Projekat[]>(this.apiUrl);
  }

  getById(id : number){
    return this.http.get<Projekat>(`${this.apiUrl}/${id}`)
  }

  add(projekat : Projekat){
    return this.http.post<Projekat>(this.apiUrl, projekat);
  }

  update(id : number, projekat : Projekat){
    return this.http.put<Projekat>(`${this.apiUrl}/${id}`, projekat)
  }

  delete(id : number){
    return this.http.delete(`${this.apiUrl}/${id}`)
  }
}
