import { Directive, HostListener } from '@angular/core';
import { NgControl } from '@angular/forms';

@Directive({
  selector: '[appOnlyTextMac]',
  standalone: true
})
export class OnlyTextMacDirective {

    constructor(
      private readonly ngControl: NgControl
    ) {}
  
    @HostListener('input', ['$event'])
    onInput(event: InputEvent) {
      const input = event.target as HTMLInputElement;
      let cursorStart = input.selectionStart ?? input.value.length;
  
      let originalValue = input.value;
      const textBeforeCursor = originalValue.slice(0, cursorStart);
  
      const sanitizedValue = originalValue
        .replace(/[^\p{L} ]/gu, '')
        .replace(/^\s+/, '')
        .replace(/\s{2,}/g, ' ');
      
      const sanitizedBeforeCursor = textBeforeCursor
        .replace(/[^\p{L} ]/gu, '')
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
