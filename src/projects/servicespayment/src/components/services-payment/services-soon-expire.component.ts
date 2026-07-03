import { CommonModule } from '@angular/common';
import { AfterViewChecked, AfterViewInit, ChangeDetectorRef, Component, ElementRef, inject, NgZone, OnInit, signal, ViewChild } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { BanbifBxiUiTitleComponent } from '../../lib/banbif-bxi-ui-title/banbif-bxi-ui-title.component';
import { BreadcrumbService } from '../../core/utils/breadcrumb.service';
import { BanbifBxiUiMessageComponent } from '../../lib/banbif-bxi-ui-message/banbif-bxi-ui-message.component';
import { GtmTagService } from '../../services/gtm-tag.service/gtm-tag.service';
import { UserFacadeService } from '../../core/facade/user-facade.service';
import { breadcrumbHome, breadcrumbHomeAccount, breadcrumbHomeCreditCard } from '../../core/service_payment_breadcrumbs';
import { PAYMENT_SERVICES_TAG, PAYMENT_SUCCESSFULLY_PAGE_TAG } from '../../core/payment-services-tag';
import { ApiResponse, Company } from '../../models/services.model';
import { CategoryItem } from '../../models/categories.model';
import { AlphanumericDirective } from '../../directives/alphanumeric.directive';
import { AlphanumericMacDirective } from '../../directives/alphanumeric-mac.directive';
import { BaseTransPaymentComponent } from '../../core/payment-services-base';
import { PaymentServicesSharedModule } from '../../shared/payment-services/payment-services-shared.module';
import { ServicesPaymentTrackingFacade } from '../../core/facade/gtm/services-payment-tracking.facade';
@Component({
  selector: 'app-services-soon-expire',
  standalone: true,
  imports: [CommonModule, FormsModule, BanbifBxiUiTitleComponent, BanbifBxiUiMessageComponent, AlphanumericDirective, AlphanumericMacDirective, PaymentServicesSharedModule],
  templateUrl: './services-soon-expire.component.html',
  styleUrl: './services-soon-expire.component.scss'
})
export class ServicesSoonExpireComponent extends BaseTransPaymentComponent implements AfterViewInit, OnInit, AfterViewChecked {
  @ViewChild('scrollContainer', { static: false }) scrollContainer!: ElementRef;
  @ViewChild('categoriesContainer') categoriesContainer!: ElementRef;
  @ViewChild('movementsScrollContainer') movementsContainer!: ElementRef;
  @ViewChild('searchEmpInput') searchEmpInput!: ElementRef<HTMLInputElement>;

  public searchTerm = signal<string>('');
  public userId = signal<string>('');
  public categoriesList = signal<any[]>([]);
  public companiesList = signal<any[]>([]);
  public filteredCompaniesList = signal<any[]>([]);
  public selectedCategory = signal<string | null>(null);
  private hasFetchedCompanies = false;
  public baseCompaniesList = signal<any[]>([]);
  public isFocused = signal<boolean>(false);
  public isInputDisabled = signal<boolean>(false);
  public isCategorySearch = signal<boolean>(false);
  public afterSpinnerFocus = signal<boolean>(false);
  public showMfaEnroll = signal<boolean>(true);
  public isApple: boolean = false;
  private lastIsSearching = true;
  public hasData = signal<boolean>(true);
  private readonly breadcrumbService = inject(BreadcrumbService);
  private readonly userFacadeService = inject(UserFacadeService);
  private readonly gtmTagService = inject(GtmTagService);
  private readonly cdRef = inject(ChangeDetectorRef);
  private readonly ngZone = inject(NgZone);
  private readonly ServicesPaymentTrackingFacade = inject(ServicesPaymentTrackingFacade);

  constructor() {
    super();
    const isMacOS = /Mac/.test(navigator.platform);
    const isIOS = /iPhone|iPad|iPod/.test(navigator.platform) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
    const isApple = isMacOS || isIOS;
    this.isApple = isApple;
  }

  ngAfterViewChecked() {
    if (this.lastIsSearching && !this.isSearching()) {
      this.resetScrollAfterSearch();
    }
    this.lastIsSearching = this.isSearching();
  }

  validateInput(): void {
    const regex = /^[a-zA-Z0-9 ]*$/;
    let value = this.searchTerm().trim();

    value = value.replace(/\s{2,}/g, ' ');

    if (value !== this.searchTerm()) {
      this.searchTerm.set(value);
    }
  }

  private focusOnContainer() {
    setTimeout(() => {
      const isInputFocused = document.activeElement?.tagName === 'INPUT';
      if (!isInputFocused && this.movementsContainer?.nativeElement) {
        this.movementsContainer.nativeElement.focus({ preventScroll: true });
      }
    }, 100);
  }

  resetScrollAfterSearch() {
    if (this.scrollContainer) {
      const container = this.scrollContainer.nativeElement;
      container.scrollLeft = 0;

      const leftArrow = document.getElementById('scrollLeft');
      if (leftArrow) {
        leftArrow.style.display = 'none';
      }

      const rightArrow = document.getElementById('scrollRight');
      if (rightArrow) {
        const maxScrollLeft = container.scrollWidth - container.clientWidth;
        rightArrow.style.display = maxScrollLeft > 5 ? 'flex' : 'none';
      }
    }
  }

  loadServiceTagPage = (): void => 
    this.ServicesPaymentTrackingFacade.trackServicesPaymentHome();

  loadUserId(): void {
    this.userId.set(this.userFacadeService.getUserId());
  }

  ngOnInit(): void {
    const me = this;
    me.validateEnrollMfa();
    me.scrollHorizontally('right');
    setTimeout(() => {
      this.updateArrowVisibility(true);
    }, 0);
    me.loadUserId();
    me.mapperBreadcrumbs();
    me.userIdGlobal();
    me.loadServiceTagPage();
    me.loadCategories();
    me.loadProducts();
    me.focusOnContainer();
    me.loadCompanies();
  }

  validateEnrollMfa(): void {
    if ((window as any).__shared_factors__) {
      let factors = (window as any).__shared_factors__;
      if (!Array.isArray(factors)) {
        factors = [factors];
      }

      if (factors.includes('otp')) {
        this.showMfaEnroll.set(false);
      }
    }
  }

  private loadCompanies(): void {
    this.isInputDisabled.set(true);

    this.paymentService.getCompanies({ companyName: '' }).subscribe({
      next: (response: ApiResponse<Company>) => {
        const raw = response.datos || [];
        this.allCompanies = this.distinctExact(raw);
        this.filteredCompaniesList.set(this.allCompanies);
        this.hasFetchedCompanies = true;
      },
      error: () => this.handleErrorDialog(),
      complete: () => this.isInputDisabled.set(false)
    });
  }

  loadCategories(): void {
    const me = this;
    const order = ['S', 'P', 'U', 'M', 'C', 'B', 'N', 'I', 'AFP'];

    me.paymentService.getCategories().subscribe({
      next: (response: ApiResponse<CategoryItem>) => {
        const sortedCategories = response.datos.sort((a, b) => {
          const indexA = order.indexOf(a.code);
          const indexB = order.indexOf(b.code);

          if (indexA === -1 && indexB === -1) return 0;
          if (indexA === -1) return 1;
          if (indexB === -1) return -1;

          return indexA - indexB;
        });

        me.categoriesList.set(sortedCategories);

        this.ngZone.runOutsideAngular(() => {
          setTimeout(() => {
            this.ngZone.run(() => {
              this.cdRef.detectChanges();
              this.updateArrowVisibility(true);
            });
          }, 100);
        });
      },
      error: () => me.handleErrorDialog()
    });
  }

  userIdGlobal() {
    if ((window as any).userId) {
      const userId = (window as any).userId;
      this.userId = userId;
      this.userFacadeService.setUserId(userId);
    }
  }

  clearSearch() {
    this.hasFetchedCompanies = false;
    this.searchTerm.set('');
    this.clearFilteredCompanies();
  }

  closeCategory() {
    this.selectedCategory.set(null);
    this.isCategorySearch.set(false);
    this.onSearchChange();
    setTimeout(() => {
      if (this.scrollContainer) {
        this.scrollContainer.nativeElement.scrollLeft = 0;
      }
      this.updateArrowVisibility();
    }, 100);
  }

  mapperBreadcrumbs(): void {
    let url = history.state.origin ?? this.paymentDataService.origin();
    this.paymentDataService.origin.set(url);
    if (url === 'target-detail-products') this.mapperBreadcrumbsHome(breadcrumbHomeCreditCard);
    else if (url === 'account-detail-products') this.mapperBreadcrumbsHome(breadcrumbHomeAccount);
    else if (url === 'home') this.mapperBreadcrumbsHome(breadcrumbHome);
    else this.mapperBreadcrumbsHome(breadcrumbHome);
  }

  mapperBreadcrumbsHome = (breadcrumb: any): void => this.breadcrumbService.setBreadcrumbs(breadcrumb);

  getIconPath(iconName: string, iconCode: string): string {
    const codeToIconMap: Record<string, string> = {
      P: 'compañias',
      M: 'municipalidades',
      C: 'colegios',
      U: 'universidades',
      B: 'clubes',
      N: 'nidos',
      S: 'servicios',
      I: 'institutos',
      AFP: 'afp'
    };

    if (iconCode && codeToIconMap[iconCode]) iconName = codeToIconMap[iconCode];
    if (!iconName) return '/assets/img/server-payment/services-list/compañias-icon.png';
    iconName = `${iconName}-icon.png`;
    return `/assets/img/server-payment/services-list/${iconName}`;
  }

  getCompanyIconPath(company: any): string {
    if (company.iconName) {
      return `/assets/img/server-payment/featured/${company.iconName}`;
    }

    return './assets/img/server-payment/recent-operations.svg';
  }

  scrollHorizontally(direction: 'left' | 'right') {
    if (!this.scrollContainer) return;
    const container = this.scrollContainer.nativeElement;
    const scrollAmount = 150;

    container.scrollBy({
      left: direction === 'left' ? -scrollAmount : scrollAmount,
      behavior: 'smooth'
    });

    setTimeout(() => this.updateArrowVisibility(), 300);
  }

  updateArrowVisibility(resetLeft: boolean = false) {
    if (!this.scrollContainer) return;

    const container = this.scrollContainer.nativeElement;
    const leftArrow = document.getElementById('scrollLeft');
    const rightArrow = document.getElementById('scrollRight');

    if (!leftArrow || !rightArrow) return;
    rightArrow.style.display = 'flex';

    if (resetLeft) {
      container.scrollLeft = 0;
      leftArrow.style.display = 'none';
    } else {
      leftArrow.style.display = container.scrollLeft > 5 ? 'flex' : 'none';
    }

    const isAtEnd = container.scrollLeft + container.clientWidth >= container.scrollWidth - 5;
    rightArrow.style.display = isAtEnd ? 'none' : 'flex';
  }

  ngAfterViewInit(): void {
    setTimeout(() => {
      this.updateArrowVisibility(true);
    }, 100);
  }

  outFocus(valor: boolean) {
    setTimeout(() => {
      this.afterSpinnerFocus.set(valor);
      this.isFocused.set(valor);
    }, 300); // evita que lo haga justo antes del re-focus
  }

  onSearchChange(): void {
    const searchValue = this.getNormalizedSearchTerm();

    this.updateScrollArrows(searchValue);

    if (this.shouldClearList(searchValue)) {
      this.clearFilteredCompanies();
      return;
    }

    this.filterCompaniesLocally(searchValue);

    this.searchEmpInput.nativeElement.focus();
    this.isFocused.set(true);
  }

  onPaste(): void {
    this.hasFetchedCompanies = false;
  }

  private getNormalizedSearchTerm(): string {
    return this.searchTerm().toLowerCase().trim();
  }

  private updateScrollArrows(searchValue: string): void {
    if (!this.scrollContainer || searchValue.length >= 1) return;

    const container = this.scrollContainer.nativeElement;
    container.scrollLeft = 0;

    this.toggleArrowVisibility('scrollLeft', false);

    const rightArrowVisible = container.scrollWidth - container.clientWidth > 5;
    this.toggleArrowVisibility('scrollRight', rightArrowVisible);
  }

  private toggleArrowVisibility(id: string, visible: boolean): void {
    const arrow = document.getElementById(id);
    if (arrow) arrow.style.display = visible ? 'flex' : 'none';
  }

  private shouldClearList(searchValue: string): boolean {
    return (searchValue.length === 0 && !this.isCategorySearch()) || (searchValue.length < 1 && !this.isCategorySearch());
  }

  private clearFilteredCompanies(): void {
    this.hasFetchedCompanies = false;
    this.hasData.set(true);
    this.filteredCompaniesList.set([]);
  }

  allCompanies: Company[] = [];

  private filterCompaniesLocally(searchValue: string): void {
    const filtered = this.allCompanies
      .filter(company =>
        company.name.toLowerCase().includes(searchValue.toLowerCase())
      )
      .sort((a, b) => a.name.localeCompare(b.name));

    this.filteredCompaniesList.set(filtered);
    this.hasData.set(filtered.length > 0);
  }

  private distinctExact(companies: Company[]): Company[] {
  const seen = new Set<string>();

  return companies.filter(c => {
    const key = JSON.stringify(c);

    if (seen.has(key)) {
      return false;
    }

    seen.add(key);
    return true;
  });
}

  isSearching(): boolean {
    return this.searchTerm().trim().length > 0;
  }

  goBack = () => this.router.navigate(['/home']);

  handleBtnService(item: any) {
    this.ServicesPaymentTrackingFacade.trackServicesPaymentClick(item.name, '');
    this.handleHighlightService(item);
  }

  handleProminentClick(item: any) {
    this.ServicesPaymentTrackingFacade.trackServicesPaymentClick(item.name, 'Destacados');
    this.handleHighlightService(item);
  }

  handleCategoryClick(category: any) {
    this.isCategorySearch.set(true);
    const gtmTag = {
      ...PAYMENT_SERVICES_TAG,
      texto_elemento: category.description
    };
    this.gtmTagService.pushTagService(gtmTag);
    this.selectedCategory.set(category.description);

    if (!this.hasFetchedCompanies) {
      this.paymentService.getCompanies({ categoryCode: category.code }).subscribe({
        next: response => {
          const unique = this.distinctExact(response.datos);
          this.baseCompaniesList.set(unique);
          this.companiesList.set(unique);
          this.hasFetchedCompanies = true;
          const filtered = this.filterCompaniesByCategory(category.description, unique);
          this.filteredCompaniesList.set(filtered);

          this.focusOnContainer();
        },
        error: err => this.filteredCompaniesList.set([])
      });
    } else {
      const filtered = this.filterCompaniesByCategory(category.description, this.baseCompaniesList());
      this.filteredCompaniesList.set(filtered);
      this.focusOnContainer();
    }
  }

  private filterCompaniesByCategory(category: string, companies: any[]): any[] {
    return companies.filter(company => company.categories?.some((cat: { description: string }) => cat.description === category));
  }
}
