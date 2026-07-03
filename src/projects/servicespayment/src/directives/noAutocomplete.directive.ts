import { Directive, ElementRef, AfterViewInit } from '@angular/core';

@Directive({
  selector: '[appNoAutocomplete]',
  standalone: true,
})
export class NoAutocompleteDirective implements AfterViewInit {
  private isMac: boolean = false;
  constructor(private el: ElementRef<HTMLInputElement>) {
    const isMacOS = /Mac/.test(navigator.platform);
    this.isMac = isMacOS;
  }

  ngAfterViewInit() {
    const input = this.el.nativeElement;

    // Fuerzo atributos “off”
    input.setAttribute('autocomplete', 'off');
    input.setAttribute('autocorrect', 'off');
    input.setAttribute('autocapitalize', 'none');
    input.setAttribute('spellcheck', 'false');

    if (this.isMac) {
      input.name = 'noop_' + Math.random().toString(36).substring(2);
      input.readOnly = true;
      input.addEventListener('focus', () => {
        input.readOnly = false;
      });
    }
  }
}
