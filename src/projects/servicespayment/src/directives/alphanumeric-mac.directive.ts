import { Directive, HostListener } from '@angular/core';
import { NgControl } from '@angular/forms';

@Directive({
  selector: '[appAlphanumericMac]',
  standalone: true
})
export class AlphanumericMacDirective {
  constructor(
    private readonly ngControl: NgControl
  ) {}

  @HostListener('input', ['$event'])
  onInput(event: InputEvent) {
    const input = event.target as HTMLInputElement;
    let cursorStart = input.selectionStart ?? input.value.length; // Guarda la posición del cursor

    // Captura el valor original antes de limpiar caracteres no permitidos
    let originalValue = input.value;
    const textBeforeCursor = originalValue.slice(0, cursorStart);

    const sanitizedValue = originalValue
    .replace(/[^a-zA-Z0-9ñÑ\s]/g, '')
    .replace(/^\s+/, '')
    .replace(/\s{2,}/g, ' ');

  const sanitizedBeforeCursor = textBeforeCursor
    .replace(/[^a-zA-Z0-9ñÑ\s]/g, '')
    .replace(/^\s+/, '')
    .replace(/\s{2,}/g, ' ');

    const newCursorPosition = sanitizedBeforeCursor.length;
    if (originalValue !== sanitizedValue) {
      requestAnimationFrame(() => {
        input.setSelectionRange(newCursorPosition, newCursorPosition);
      });
    }

    if (this.ngControl.control) {
      this.ngControl.control.setValue(sanitizedValue, { emitEvent: true });
    }
  }
}

