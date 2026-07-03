import { CommonModule } from '@angular/common';
import { Component, ElementRef, HostListener, input, output, signal, ViewChild } from '@angular/core';
import { Service } from '../../models/services.model';

@Component({
  selector: 'app-banbif-bxi-ui-select-button',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './banbif-bxi-ui-select-button.component.html',
  styleUrl: './banbif-bxi-ui-select-button.component.scss'
})
export class BanbifBxiUiSelectButtonComponent {
  @ViewChild('container', { static: true }) containerRef!: ElementRef;
  public readonly listItems = input<Service[]>([]);
  public selectedLabel = input<string>("");
  public selectedItem = input<any>();
  public selectItem = output<Service>();
  public isOpen = signal<boolean>(false);

  @HostListener('document:click', ['$event'])
  onClickOutside(event: MouseEvent): void {
    const clickedInside = this.containerRef?.nativeElement.contains(event.target);
    if (!clickedInside && this.isOpen()) {
      this.closeDropdown();
    }
  }

  onInit() {
    if (this.isSingleItem) {
      this.selectedItem().set(this.listItems()[0]);
    }
  }


  get isSingleItem(): boolean {
    return this.listItems().length === 1;
  }

  closeDropdown() {
    this.isOpen.set(false);
  }

  toggleOpen(): void {
    if (!this.isSingleItem) {
      this.isOpen.update(value => !value);
    }
  }

  onSelect(item: Service): void {
    this.isOpen.set(false);
    if (!this.isSingleItem) {
      this.selectItem.emit(item);
    }
    this.selectedItem()?.set(item);
  }

}
