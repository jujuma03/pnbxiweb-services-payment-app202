import { Directive, ElementRef, HostListener } from '@angular/core';
import { NgControl } from '@angular/forms';

@Directive({
    selector: '[appNumberFormatter]',
    standalone: true
})
export class AmountFormatterDirective {

    constructor(
        private readonly el: ElementRef,
        private readonly ngControl: NgControl,
    ) { }

    @HostListener('input', ['$event'])
    onInput(event: KeyboardEvent): void {
        let inputValue = this.el.nativeElement.value;

        // Elimina caracteres no numéricos excepto el punto
        inputValue = inputValue.replace(/[^0-9.]/g, '');

        if (/^0+$/.test(inputValue)) {
            inputValue = '0';  // Considera solo "0" si son ceros
        }

        // Si el campo se borra completamente, dejar el placeholder
        if (inputValue === '') {
            this.el.nativeElement.value = '';
            return;
        }

        // Si comienza con un punto, lo elimina
        if (inputValue.startsWith('.')) {
            inputValue = '0.';
        }

        // Elimina ceros al principio (excepto si va seguido de un punto)
        if (inputValue.startsWith('0') && inputValue.length > 1 && inputValue[1] !== '.') {
            inputValue = inputValue.replace(/^0+/, '');
        }

        // Divide la parte entera y decimal
        const [integer, decimal] = inputValue.split('.');

        // Elimina comas existentes y vuelve a aplicar el formato de miles
        const cleanedInteger = integer ? integer.replace(/,/g, '') : '';
        const formattedInteger = cleanedInteger.replace(/\B(?=(\d{3})+(?!\d))/g, ',');

        // Limita a 6 dígitos enteros (sin contar las comas)
        const limitedInteger = cleanedInteger.length > 6
            ? cleanedInteger.substring(0, 6)
            : cleanedInteger;

        const finalInteger = limitedInteger.replace(/\B(?=(\d{3})+(?!\d))/g, ',');

        // Recompone el valor con la parte decimal (si existe)
        inputValue = decimal !== undefined ? `${finalInteger}.${decimal}` : finalInteger;

        // Limita a 2 dígitos decimales
        if (decimal && decimal.length > 2) {
            inputValue = `${finalInteger}.${decimal.substring(0, 2)}`;
        }

        // Si el número comienza con "0." y tiene dos decimales, se ajusta a "0"
        if (inputValue.startsWith('0.') && decimal && decimal.length === 2) {
            inputValue = '0';
        }
        this.el.nativeElement.value = inputValue;
        this.ngControl.control?.setValue(inputValue);
    }
}