import { Component, inject, signal, type OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import type { Projekat } from '../../models/projekat';
import type { Zadatak } from '../../models/zadatak';
import { ProjekatServices } from '../../services/projekat-services';
import { ZadatakServices } from '../../services/zadatak-services';
import { Zadaci } from '../zadaci/zadaci';
import { PotvrdaBrisanja } from '../potvrda-brisanja/potvrda-brisanja';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { StatusZadatka } from '../../enums/status-zadatka';

@Component({
  selector: 'app-detalji-projekta',
  imports: [RouterLink, Zadaci, MatDialogModule, MatSnackBarModule],
  templateUrl: './detalji-projekta.html',
  styleUrl: './detalji-projekta.css',
})
export class DetaljiProjekta implements OnInit {
  activatedRoute = inject(ActivatedRoute);
  projekatService = inject(ProjekatServices);
  zadatakService = inject(ZadatakServices);
  dialog = inject(MatDialog);
  snackBar = inject(MatSnackBar)

  projekat = signal<Projekat | null>(null);
  zadaci = signal<Zadatak[]>([]);

  ngOnInit(): void {
    this.activatedRoute.params.subscribe(p => {
      const id = Number(p['id']);
      this.projekatService.getById(id).subscribe(d => {
        this.projekat.set(d);
      });

      this.zadatakService.getByProjekatId(id).subscribe(d => {
        this.zadaci.set(d);
      });
    });
  }

  getBrojNovih(){
    return this.zadaci().filter(z => z.status === StatusZadatka.Novo).length;
  }

  getBrojUToku(){
    return this.zadaci().filter(z => z.status === StatusZadatka.UToku).length;
  }

  getBrojZavrsenih(){
    return this.zadaci().filter(z => z.status === StatusZadatka.Zavrseno).length;
  }

  obrisiZadatak(id: number) {
    const dialogRef = this.dialog.open(PotvrdaBrisanja,
      {
        width: '420px'
      }
    );

    dialogRef.afterClosed().subscribe((rezultat: boolean) => {
      if (!rezultat) {
        return;
      }

      this.zadatakService.delete(id).subscribe(() => {
        const azuriraniZadaci = this.zadaci().filter(z => z.id !== id);
        this.zadaci.set(azuriraniZadaci);
        this.snackBar.open("Zadatak uspesno obrisan!", "Zatvori", {duration: 4000})
      });
    });
  }
}

