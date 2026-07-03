import { Component, ElementRef, EventEmitter, HostListener, inject, Input, OnInit, output, Output, ViewChild } from '@angular/core';
import { Observable } from 'rxjs';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { BreadcrumbService } from '../../core/utils/breadcrumb.service';
import { Breadcrumb } from '../../core/models/breadcrumb.model';
import { NotificationService } from '../../services/notification/notification.service';
import { DIALOGS } from '../../constant/text';

@Component({
  selector: 'app-banbif-bxi-ui-title',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './banbif-bxi-ui-title.component.html',
  styleUrl: './banbif-bxi-ui-title.component.scss'
})
export class BanbifBxiUiTitleComponent implements OnInit {
  selected: 'credit' | 'services' = 'credit';
  hovered: 'credit' | 'services' | null = null;
  viewDrop: boolean = false;
  urlTarget: string = '';
  urlServices: string = '/home/service-payment';
  breadcrumbs$!: Observable<Breadcrumb[]>;
  @Input() title!: string;
  @Input() hideImage: boolean = false;
  @Output() goBack = new EventEmitter<void>();
  @Input() origin = '';
  textBreadCrumb: string = "";

  @ViewChild('dropdownMenu') dropdownMenu!: ElementRef;
  @ViewChild('breadcrumbContainer') breadcrumbContainer!: ElementRef;

  public breadcrumbClicked = output<Breadcrumb>();
  private readonly notificationService = inject(NotificationService);
  private readonly router = inject(Router);

  constructor(private readonly breadcrumbService: BreadcrumbService) { }

  ngOnInit(): void {
    if (this.origin === 'account-detail-products') {
      this.textBreadCrumb = "Cuentas";
      this.urlTarget = "/home/products/accounts";
    } 
    else if (this.origin === 'target-detail-products'){
      this.textBreadCrumb = "Tarjeta de crédito"
      this.urlTarget = "/home/products/credit-card";
    };
    this.breadcrumbs$ = this.breadcrumbService.breadcrumbs$;
  }

  handleClick(event: Event, breadcrumb: Breadcrumb) {
    if (breadcrumb.label === '...') {
      this.showDrop(event);
    } else {
      this.router.navigate([breadcrumb.url]);
    }

    this.breadcrumbClicked.emit(breadcrumb);
}


  showDrop(event: any) {
    event.stopPropagation();
    this.viewDrop = !this.viewDrop;
  }

  viewTooltip(): void {
    this.notificationService.showMessageInfoGeneral(DIALOGS.tooltip.title, DIALOGS.tooltip.message);
  }

  @HostListener('document:click')
  onDocumentClick() {
    if (this.viewDrop) {
      this.viewDrop = false;
    }
  }

  
}
