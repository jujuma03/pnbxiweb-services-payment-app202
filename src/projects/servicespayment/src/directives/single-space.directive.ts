import { Directive, HostListener } from '@angular/core';
import { NgControl } from '@angular/forms';

@Directive({
  selector: '[appSingleSpace]',
  standalone: true
})
export class SingleSpaceDirective {

  constructor(private ngControl: NgControl) { }

  @HostListener('input', ['$event'])
  onInput(event: Event): void {
    const inputElement = event.target as HTMLInputElement;
    let valor: string = inputElement.value;
    const valorLimpio = valor.replace(/\s+/g, ' ');
    if (valor !== valorLimpio) {
      this.ngControl.control?.setValue(valorLimpio, { emitEvent: false });
    }
  }
}
