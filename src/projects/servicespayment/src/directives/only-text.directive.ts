import { Directive, ElementRef, HostListener } from '@angular/core';
import { NgControl } from '@angular/forms';

@Directive({
  selector: '[appOnlyText]',
  standalone: true
})
export class OnlyTextDirective {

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

    if (this.allowedKeys.has(key)) {
      return;
    }

    if (!/^[\p{L} ]$/u.test(key)) {
      event.preventDefault();
    }
  }

  @HostListener('input', ['$event'])
  onInput(event: Event): void {
    const input = this.el.nativeElement as HTMLInputElement;
    const cursorPosition = input.selectionStart || 0;

    let sanitizedValue = input.value
      .replace(/[^\p{L} ]/gu, '')
      .replace(/^\s+/, '')
      .replace(/\s{2,}/g, ' ');

    if (sanitizedValue.length > 30) {
      sanitizedValue = sanitizedValue.substring(0, 30);
    }

    if (input.value === sanitizedValue) {
      return;
    }

    const adjustment = input.value.length - sanitizedValue.length;
    const newCursorPosition = Math.max(0, cursorPosition - adjustment);

    input.value = sanitizedValue;
    this.ngControl.control?.setValue(sanitizedValue, { emitEvent: false });

    requestAnimationFrame(() => {
      input.setSelectionRange(newCursorPosition, newCursorPosition);
    });
  }

  @HostListener('paste', ['$event'])
  onPaste(event: ClipboardEvent): void {
    event.preventDefault();

    const clipboardData = event.clipboardData;
    let pastedText = clipboardData?.getData('text') || '';

    pastedText = pastedText
      .replace(/^\s+/, '')          // Elimina espacios al inicio
      .replace(/\s+$/, '')          // Elimina espacios al final
      .replace(/\s{2,}/g, ' ')      // Reemplaza múltiples espacios por uno
      .replace(/[^\p{L} ]/gu, ''); // Solo alfanumérico y espacios

    const input = this.el.nativeElement as HTMLInputElement;
    const cursorPosition = input.selectionStart || 0;
    const originalValue = input.value;

    const newValue =
      originalValue.slice(0, cursorPosition) +
      pastedText +
      originalValue.slice(input.selectionEnd || 0);

    const sanitizedValue = newValue.length > 12 ? newValue.substring(0, 12) : newValue;

    input.value = sanitizedValue;
    this.ngControl.control?.setValue(sanitizedValue, { emitEvent: false });

    const newCursorPosition = Math.min(
      cursorPosition + pastedText.length,
      sanitizedValue.length
    );
    requestAnimationFrame(() => {
      input.setSelectionRange(newCursorPosition, newCursorPosition);
    });
  }


}
