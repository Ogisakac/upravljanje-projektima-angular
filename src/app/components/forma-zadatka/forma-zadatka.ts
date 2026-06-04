import { Component, inject, type OnInit } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import type { Zadatak } from '../../models/zadatak';
import { ZadatakServices } from '../../services/zadatak-services';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';

@Component({
  selector: 'app-forma-zadatka',
  imports: [ReactiveFormsModule, MatSnackBarModule],
  templateUrl: './forma-zadatka.html',
  styleUrl: './forma-zadatka.css',
})
export class FormaZadatka implements OnInit{
  fb = inject(FormBuilder);
  router = inject(Router);
  activatedRoute = inject(ActivatedRoute);
  zadatakService = inject(ZadatakServices);
  snackBar = inject(MatSnackBar);

  idZaIzmenu: number | null = null;
  projekatId: number | null = null;

  forma = this.fb.group({
    opis: this.fb.control('', Validators.required),
    status: this.fb.control(1, Validators.required),
    prioritet: this.fb.control(1, Validators.required),
  });

  ngOnInit(): void {
    this.activatedRoute.params.subscribe(p => {
      if (p['projekatId']) {
        this.projekatId = Number(p['projekatId']);
      }
      if (p['id']) {
        this.idZaIzmenu = Number(p['id']);

        this.zadatakService.getById(this.idZaIzmenu).subscribe(zadatak => {
          this.projekatId = zadatak.projekatId;

          this.forma.patchValue({
            opis: zadatak.opis,
            status: zadatak.status,
            prioritet: zadatak.prioritet
          });
        });
      }
    });
  }

  sacuvaj() {
    if (this.forma.invalid || this.projekatId === null) {
      return;
    }

    const zadatak: Zadatak = {
      id: this.idZaIzmenu ?? 0,
      projekatId: this.projekatId,
      opis: this.forma.value.opis ?? '',
      status: Number(this.forma.value.status),
      prioritet: Number(this.forma.value.prioritet),
    };

    if (this.idZaIzmenu) {
      this.zadatakService.update(this.idZaIzmenu, zadatak).subscribe(() => {
        this.snackBar.open("Zadatak uspesno izmenjen!", "Zatvori", {duration: 5000})
        this.router.navigate(['/projekti', zadatak.projekatId]);
      });
    } else {
      this.zadatakService.add(zadatak).subscribe(() => {
        this.snackBar.open("Zadatak uspesno dodat!", "Zatvori", {duration: 5000})
        this.router.navigate(['/projekti', zadatak.projekatId]);
      });
    }
  }
}