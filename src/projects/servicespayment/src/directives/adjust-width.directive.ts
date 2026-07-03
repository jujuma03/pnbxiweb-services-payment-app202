import {
  AfterViewInit,
  Directive,
  ElementRef,
  HostListener,
  Input,
  Renderer2
} from '@angular/core';

@Directive({
  selector: '[appAdjustWidth]',
  standalone: true
})
export class AdjustWidthDirective implements AfterViewInit {
  private canvas = document.createElement('canvas');
  
  /** Permite sobreescribir el ancho máximo desde el template */
  @Input('appAdjustWidthMax') maxWidthInput?: number;

  private maxWidth = 800;   // aumentado de 590 a 800px por defecto
  private minWidth = 60;    // mínimo de 60px para que quepa "0.00"
  private padding = 20;     // 20px de colchón extra

  constructor(private el: ElementRef<HTMLInputElement>, private renderer: Renderer2) {}

  ngAfterViewInit(): void {
    this.setResponsiveMaxWidth();
    this.adjustWidth();

    window.addEventListener('resize', () => {
      this.setResponsiveMaxWidth();
      this.adjustWidth();
    });
  }

  @HostListener('input')
  onInput(): void {
    setTimeout(() => this.adjustWidth(), 0);
  }

  @HostListener('paste')
  onPaste(): void {
    setTimeout(() => this.adjustWidth(), 0);
  }

  @HostListener('blur')
  onBlur(): void {
    setTimeout(() => this.adjustWidth(), 0);
  }


  private setResponsiveMaxWidth(): void {
    if (this.maxWidthInput) {
      // si el host pasó un valor, úsalo
      this.maxWidth = this.maxWidthInput;
      return;
    }
    // adaptamos según breakpoints (puedes retocar valores)
    if (window.matchMedia('(max-width: 400px)').matches) {
      this.maxWidth = 280;    // móvil muy pequeño
    } else if (window.matchMedia('(max-width: 768px)').matches) {
      this.maxWidth = 360;    // tablet / móvil grande
    } else {
      this.maxWidth = 800;    // escritorio
    }
  }

  public resetWidthToMin(): void {
    this.renderer.setStyle(this.el.nativeElement, 'width', `${this.minWidth}px`);
  }

  public adjustWidth(): void {
    const input = this.el.nativeElement;
    const ctx = this.canvas.getContext('2d');
    if (!ctx) return;

    const style = getComputedStyle(input);
    ctx.font = `${style.fontWeight} ${style.fontSize} ${style.fontFamily}`;

    // Medimos placeholder si no hay valor
    const text = input.value || input.placeholder || '';
    const measured = ctx.measureText(text).width;

    // Calculamos nuevo ancho con padding, entre min y max
    const newWidth = Math.min(
      this.maxWidth,
      Math.max(this.minWidth, measured + this.padding)
    );
    this.renderer.setStyle(input, 'width', `${newWidth}px`);
  }
}
