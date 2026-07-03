import { CommonModule } from '@angular/common';
import { Component, OnInit, signal } from '@angular/core';
import { MatDialogRef } from '@angular/material/dialog';

@Component({
  selector: 'app-view-token-digital',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './view-token-digital.component.html',
  styleUrl: './view-token-digital.component.scss'
})
export class ViewTokenDigitalComponent implements OnInit {

  public intervalId!: ReturnType<typeof setInterval>;
  public readonly currentIndex = signal<number>(0);
  public readonly showSpinner = signal<boolean>(true);
  public readonly currentSlide = signal<number>(0);

  constructor(
    private readonly dialogRef: MatDialogRef<ViewTokenDigitalComponent>,
  ) { }

  ngOnInit(): void {
    this.startAutoSlide();
    setTimeout(() => {
      this.showSpinner.set(false);
    }, 1000);
  }

  slides = [
    {
      id: '1.',
      image: './assets/img/other-accounts/paso_1.png',
      text: 'Ingresa a tu BanBif App desde tu celular.'
    },
    {
      id: '2.',
      image: './assets/img/other-accounts/paso_2.png',
      text: 'Selecciona la opción "Token Digital", en la pantalla de inicio. Luego, ingresa tu DNI y Clave Digital.'
    },
    {
      id: '3.',
      image: './assets/img/other-accounts/paso_3.png',
      text: '¡Listo! Ingresa el Token Digital para confirmar tu operación.'
    }
  ];

  startAutoSlide() {
    this.intervalId = setInterval(() => {
      this.nextSlide();
    }, 5000);
  }

  goToSlide(index: number) {
    this.currentIndex.set(index);
  }

  close() {
    this.dialogRef.close();
  }

  nextSlide() {
    const next = (this.currentIndex() + 1) % this.slides.length;
    this.currentIndex.set(next);
  }

  prevSlide() {
    const prev = (this.currentIndex() - 1 + this.slides.length) % this.slides.length;
    this.currentIndex.set(prev);
  }
}
