import { CommonModule } from '@angular/common';
import { Component, computed, inject, input, OnInit, output, signal } from '@angular/core';
import { TEXT_MESSAGE } from 'projects/servicespayment/src/constant/text';
import { CategoryItem } from 'projects/servicespayment/src/models/categories.model';
import { ApiResponse } from 'projects/servicespayment/src/models/services.model';
import { NotificationService } from 'projects/servicespayment/src/services/notification/notification.service';
import { PaymentService } from 'projects/servicespayment/src/services/payment/payment.service';

@Component({
  selector: 'app-highlight-companies',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './highlight-companies.component.html',
  styleUrl: './highlight-companies.component.scss'
})


export class HighlightCompaniesComponent implements OnInit {

  public readonly isSearching = input<boolean>(false);
  public readonly hasData = input<boolean>(false);
  public readonly selectedCategory = input<string | null>(null);
  public readonly handleHighlightService = output<void>();
  public readonly highLightsCompaniesList = signal<any[]>([]);
  public readonly filteredCompaniesList = input<any[]>([]);
  private readonly paymentService = inject(PaymentService);
  private readonly notificationService = inject(NotificationService);
  public readonly searchTerm = input<string>('');
  readonly showHighlights = computed(() => {
    const hasSearchTerm = this.searchTerm().trim().length > 0;
    const hasCategory = !!this.selectedCategory();
    const hasData = this.hasData();

    return !hasSearchTerm && !hasCategory && hasData;
  });

  ngOnInit(): void {
    this.loadHighLightsCompanies();
  }

  loadHighLightsCompanies(): void {
    const me = this;
    me.paymentService.getHighLightsCompanies().subscribe({
      next: (response: ApiResponse<CategoryItem>) => {
        const highlightedWithIconPath = me.addIconPathToCompanies(response.datos || []);
        me.highLightsCompaniesList.set(highlightedWithIconPath);
      },
      error: error => me.handleErrorDialog(),
    });
  }

  handleErrorDialog() {
    this.notificationService.showXhrErrorMessageTransfer(TEXT_MESSAGE.ERROR);
  }

  private addIconPathToCompanies(companiesFeatured: any[]): any[] {
    return companiesFeatured.map(companiesFeatured => {
      const iconPath = `/assets/img/server-payment/featured/${companiesFeatured.iconName}`;
      return {
        ...companiesFeatured,
        iconPath
      };
    });
  }
}
