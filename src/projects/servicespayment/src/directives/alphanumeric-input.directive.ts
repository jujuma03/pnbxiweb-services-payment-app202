import { Directive, HostListener, Input, ElementRef } from '@angular/core';

@Directive({
  selector: '[strictMaxlength]',
  standalone: true
})
export class StrictMaxlengthDirective {
  /** Permite leer <input strictMaxlength="15"> */
  @Input('strictMaxlength') maxLength = 15;

  constructor(private el: ElementRef<HTMLInputElement>) {}

  /** Keydown: bloquea dead-keys y teclas imprimibles si ya estamos al tope */
  @HostListener('keydown', ['$event'])
  onKeydown(event: KeyboardEvent) {
    const input = this.el.nativeElement;

    // Deja pasar navegación/edición siempre
    if (
      event.ctrlKey || event.metaKey || event.altKey ||
      ['Backspace','Delete','ArrowLeft','ArrowRight','Tab','Enter'].includes(event.key)
    ) {
      return;
    }

    // Dead-key (acentos sueltos) o cualquier carácter imprimible
    if (
      (event.key === 'Dead' || event.key.length === 1) &&
      input.value.length >= this.maxLength
    ) {
      event.preventDefault();
    }
  }

  /** beforeinput: bloquea composiciones de dead-keys y pegados excedentes */
  @HostListener('beforeinput', ['$event'])
  onBeforeInput(event: InputEvent) {
    const input = this.el.nativeElement;

    // dead-keys en algunos navegadores usan composition
    if (event.inputType === 'insertCompositionText') {
      event.preventDefault();
      return;
    }

    // pegado o inserción de texto largo
    if (
      ['insertText','insertFromPaste'].includes(event.inputType) &&
      input.value.length + (event.data?.length ?? 0) > this.maxLength
    ) {
      event.preventDefault();
    }
  }

  /** paste: por si antes del beforeinput no cubre algún caso */
  @HostListener('paste', ['$event'])
  onPaste(event: ClipboardEvent) {
    const input = this.el.nativeElement;
    const pasted = event.clipboardData?.getData('text') ?? '';
    if (input.value.length + pasted.length > this.maxLength) {
      event.preventDefault();
    }
  }
}
