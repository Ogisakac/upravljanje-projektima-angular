import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import type { Zadatak } from '../models/zadatak';

@Injectable({
  providedIn: 'root',
})
export class ZadatakServices {
  http = inject(HttpClient);
  apiUrl = "http://localhost:3000/zadaci";

  getAll(){
    return this.http.get<Zadatak[]>(this.apiUrl);
  }

  getById(id : number){
    return this.http.get<Zadatak>(`${this.apiUrl}/${id}`)
  }

   getByProjekatId(projekatId: number) {
    return this.http.get<Zadatak[]>(
      `${this.apiUrl}?projekatId=${projekatId}`
    );
  }

  add(zadatak : Zadatak){
    return this.http.post<Zadatak>(this.apiUrl, zadatak);
  }

  update(id : number, zadatak : Zadatak){
    return this.http.put<Zadatak>(`${this.apiUrl}/${id}`, zadatak)
  }

  delete(id : number){
    return this.http.delete(`${this.apiUrl}/${id}`)
  }
}
