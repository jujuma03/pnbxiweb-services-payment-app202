import { Component, Input, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ConstancyData } from '../../models/constancy-data.model';
import { FormItem } from '../../models/form-design.model';

@Component({
  selector: 'app-template-constancy',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './template-constancy.component.html',
  styleUrl: './template-constancy.component.scss'
})
export class TemplateConstancyComponent implements OnInit{
  @Input() data! : ConstancyData;
  public formData = signal<FormItem[]>([]);

  ngOnInit(): void {
  }
}
