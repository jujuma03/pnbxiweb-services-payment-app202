import { Directive, ElementRef, HostListener } from '@angular/core';
import { NgControl } from '@angular/forms';

@Directive({
    standalone: true,
    selector: '[appAlphanumericNoSpaces]',
})
export class AlphanumericNoSpacesDirective {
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

    private readonly allowedRegex = /^[a-zA-Z0-9ñÑ]$/;
    private readonly sanitizeRegex = /[^a-zA-Z0-9ñÑ]/g;

    constructor(
        private readonly el: ElementRef<HTMLInputElement>,
        private readonly ngControl: NgControl
    ) { }

    @HostListener('keydown', ['$event'])
    onKeyDown(event: KeyboardEvent): void {
        const key = event.key;

        if (this.allowedKeys.has(key)) {
            return;
        }

        // Bloquea espacios y caracteres especiales
        if (!this.allowedRegex.test(key)) {
            event.preventDefault();
        }
    }

    @HostListener('input')
    onInput(): void {
        const input = this.el.nativeElement;
        const cursorPosition = input.selectionStart || 0;

        // Elimina cualquier carácter no permitido
        let sanitizedValue = input.value.replace(this.sanitizeRegex, '');

        // Limita a 40 caracteres
        if (sanitizedValue.length > 12) {
            sanitizedValue = sanitizedValue.substring(0, 12);
        }

        if (input.value !== sanitizedValue) {
            const adjustment = input.value.length - sanitizedValue.length;
            const newCursorPosition = Math.max(0, cursorPosition - adjustment);

            input.value = sanitizedValue;
            this.ngControl.control?.setValue(sanitizedValue, { emitEvent: false });

            requestAnimationFrame(() => {
                input.setSelectionRange(newCursorPosition, newCursorPosition);
            });
        }
    }

    @HostListener('paste', ['$event'])
    onPaste(event: ClipboardEvent): void {
        event.preventDefault();

        const clipboardData = event.clipboardData;
        let pastedText = clipboardData?.getData('text') || '';

        // Elimina cualquier carácter no permitido del texto pegado
        pastedText = pastedText.replace(this.sanitizeRegex, '');

        const input = this.el.nativeElement;
        const cursorPosition = input.selectionStart || 0;
        const originalValue = input.value;

        let newValue =
            originalValue.slice(0, cursorPosition) +
            pastedText +
            originalValue.slice(input.selectionEnd || 0);

        if (newValue.length > 12) {
            newValue = newValue.substring(0, 12);
        }

        input.value = newValue;
        this.ngControl.control?.setValue(newValue, { emitEvent: false });

        const newCursorPosition = Math.min(
            cursorPosition + pastedText.length,
            newValue.length
        );

        requestAnimationFrame(() => {
            input.setSelectionRange(newCursorPosition, newCursorPosition);
        });
    }
}
