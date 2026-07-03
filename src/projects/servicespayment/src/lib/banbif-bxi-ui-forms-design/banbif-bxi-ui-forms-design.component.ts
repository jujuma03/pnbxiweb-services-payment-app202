import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-banbif-bxi-ui-forms-design',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './banbif-bxi-ui-forms-design.component.html',
  styleUrl: './banbif-bxi-ui-forms-design.component.scss'
})
export class BanbifBxiUiFormsDesignComponent {
  @Input() formData!: { label: string; value: string; extraValue?: string; visible?: boolean; pipe?: string }[];
}
