import { Directive, ElementRef, HostListener } from '@angular/core';
import { NgControl } from '@angular/forms';

@Directive({
  standalone: true,
  selector: '[appAlphanumeric]',
})
export class AlphanumericDirective {
  private readonly allowedKeys = new Set([
    'Backspace',
    'Tab',
    'Enter',
    'ArrowLeft',
    'ArrowRight',
    'Delete',
    'Home',
    'End',
    'Control',
    'Shift',
  ]);

  constructor(
    private readonly el: ElementRef,
    private readonly ngControl: NgControl
  ) { }

  @HostListener('compositionstart', ['$event'])
  onCompositionStart(event: CompositionEvent): void {
    event.preventDefault();
  }

  @HostListener('keydown', ['$event'])
  onKeyDown(event: KeyboardEvent): void {
    const key = event.key;

    // Permitir teclas de control
    if (this.allowedKeys.has(key)) {
      return;
    }

    // Bloquear caracteres especiales, tildes y acentos
    if (!/^[a-zA-Z0-9 ñÑ]$/.test(key)) {
      event.preventDefault();
    }
  }

  @HostListener('input', ['$event'])
  onInput(event: Event): void {
    const input = this.el.nativeElement as HTMLInputElement;
    const cursorPosition = input.selectionStart || 0;

    let sanitizedValue = input.value
      .replace(/ñ/g, '#')
      .replace(/Ñ/g, '#')
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/#/g, 'ñ')
      .replace(/[^a-zA-Z0-9ñÑ\s]/g, '')
      .replace(/^\s+/, '')
      .replace(/\s{2,}/g, ' ');

    if (sanitizedValue.length > 40) {
      sanitizedValue = sanitizedValue.substring(0, 40);
    }

    if (input.value !== sanitizedValue) {
      input.value = sanitizedValue;
      this.ngControl.control?.setValue(sanitizedValue, { emitEvent: false });

      requestAnimationFrame(() => {
        input.setSelectionRange(cursorPosition, cursorPosition);
      });
    }
  }

  @HostListener('paste', ['$event'])
  onPaste(event: ClipboardEvent): void {
    event.preventDefault();

    const clipboardData = event.clipboardData;
    let pastedText = clipboardData?.getData('text') || '';

    // Limpia el texto pegado
    pastedText = pastedText
      .replace(/^\s+/, '')          // Elimina espacios al inicio
      .replace(/\s+$/, '')          // Elimina espacios al final
      .replace(/\s{2,}/g, ' ')      // Reemplaza múltiples espacios por uno
      .replace(/[^a-zA-Z0-9ñÑ\s]/g, ''); // Solo alfanumérico y espacios

    const input = this.el.nativeElement as HTMLInputElement;
    const cursorPosition = input.selectionStart || 0;
    const originalValue = input.value;

    // Inserta el texto limpiado manualmente en la posición actual del cursor
    const newValue =
      originalValue.slice(0, cursorPosition) +
      pastedText +
      originalValue.slice(input.selectionEnd || 0);

    const sanitizedValue = newValue.length > 40 ? newValue.substring(0, 40) : newValue;

    input.value = sanitizedValue;
    this.ngControl.control?.setValue(sanitizedValue, { emitEvent: false });

    // Coloca el cursor después del texto pegado
    const newCursorPosition = Math.min(
      cursorPosition + pastedText.length,
      sanitizedValue.length
    );
    requestAnimationFrame(() => {
      input.setSelectionRange(newCursorPosition, newCursorPosition);
    });
  }
}
