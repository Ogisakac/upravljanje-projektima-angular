import { Component, EventEmitter, Input, Output } from '@angular/core';
import { RouterLink } from '@angular/router';

import  { Zadatak } from '../../models/zadatak';
import { StatusZadatka } from '../../enums/status-zadatka';
import { PrioritetZadatka } from '../../enums/prioritet-zadatka';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-zadaci',
  imports: [RouterLink, FormsModule],
  templateUrl: './zadaci.html',
  styleUrl: './zadaci.css',
})
export class Zadaci {
  @Input() zadaci: Zadatak[] = [];
  @Output() obrisi = new EventEmitter<number>();
  
  izabraniStatus = '';
  izabraniPrioritet = ''; 
  izabranoSortiranje = '';

  get filtriraniZadaci() {
    let filtrirani = this.zadaci;
    if (this.izabraniStatus !== '') {
      filtrirani = filtrirani.filter(
        z => z.status === Number(this.izabraniStatus)
      );
    }

    if (this.izabraniPrioritet !== '') {
      filtrirani = filtrirani.filter(
        z => z.prioritet === Number(this.izabraniPrioritet)
      );
    }
    
    if(this.izabranoSortiranje === 'prioritet-rastuce'){
      filtrirani = [...filtrirani].sort((a,b) => a.prioritet - b.prioritet);
    }
    if(this.izabranoSortiranje === 'prioritet-opadajuce'){
      filtrirani = [...filtrirani].sort((a,b) => b.prioritet - a.prioritet);
    }
    
    return filtrirani;
  }

  dobaviNazivStatusa(status: number): string {
    switch (status) {
      case StatusZadatka.Novo:
        return 'Novo';
      case StatusZadatka.UToku:
        return 'U toku';
      case StatusZadatka.Zavrseno:
        return 'Završeno';
      default:
        return '';
    }
  }

  dobaviNazivPrioriteta(prioritet: number): string {
    switch (prioritet) {
      case PrioritetZadatka.Nizak:
        return 'Nizak';
      case PrioritetZadatka.Srednji:
        return 'Srednji';
      case PrioritetZadatka.Visok:
        return 'Visok';
      default:
        return '';
    }
  }

  obrisiZadatak(id: number) {
    this.obrisi.emit(id);
  }
}