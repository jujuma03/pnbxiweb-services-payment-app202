import {
  computed,
  Directive,
  inject,
  signal,
} from '@angular/core';
import { VARIABLES, TEXT_MESSAGE } from '../constant/text';
import { ProductsResponse, Producto } from '../models/products.model';
import { REQUEST_PRODUCTS } from './request/request_static';
import { NotificationService } from '../services/notification/notification.service';
import { ProductService } from '../services/products/products.service';
import { ProductStoreService } from '../services/store/produt-store.service';
import { PaymentService } from '../services/payment/payment.service';
import { ApiResponse, Service } from '../models/services.model';
import { PaymentDataService } from '../services/store/payment.service';
import { Router } from '@angular/router';
import { finalize } from 'rxjs';
import { ScheduleUtil } from '../utils/schedule.util';

@Directive()
export class BaseTransPaymentComponent {
  public readonly productService = inject(ProductService);
  public readonly productStoreService = inject(ProductStoreService);
  public readonly notificationService = inject(NotificationService);
  public readonly paymentDataService = inject(PaymentDataService);
  public readonly paymentService = inject(PaymentService);
  public readonly router = inject(Router);
  public products = signal<Producto[]>([]);

  public readonly allProductsInvalid = computed(
    () =>
      this.products().length > 0 &&
      this.products().every(
        product => product.productStatus === VARIABLES.PRODUCT_STATUS_TEMPORAL,
      ),
  );

  loadProducts(): void {
    this.productService
      .getProducts(this.buildProductRequest())
      .pipe(
        finalize(() => {
          this.validateServiceSchedule();
        })
      )
      .subscribe({
        next: (response: ProductsResponse) => {
          const rawProducts = response.datos?.lstProducto || [];
          const filtered = this.filterProducts(rawProducts);

          this.products.set(filtered);
          this.productStoreService.setProducts(filtered);
        },
        error: error => {
          if (
            error.status === VARIABLES.ERROR_CODE_NOT_FOUND &&
            error.error.meta.mensajes[0].codigo === VARIABLES.ERROR_CODE
          ) {
            this.productStoreService.clearProducts();
            console.error('Error cargando productos:', error);

          } else if (error.status === 400) {
            this.productStoreService.clearProducts();
            this.productStoreService.setProducts([]);
            console.error('Error cargando productos:', error);

          } else {
            this.notificationService.showXhrErrorMessageTransfer(
              TEXT_MESSAGE.ERROR,
            );
            console.error('Error cargando productos:', error);
            this.productStoreService.clearProducts();
          }
        },
      });
  }

  validateServiceSchedule(): void {
    if (!ScheduleUtil.isServicePaymentAvailable()) {
      this.notificationService.openOutOfScheduleModal();
    }
  }

  private filterProducts(products: Producto[]): Producto[] {
    return products.filter((product: Producto) => {
      if (
        (product.productTypeId === VARIABLES.PRODUCT_TYPE_1 ||
          product.productTypeId === VARIABLES.PRODUCT_TYPE_2) &&
        product.productStatus !== VARIABLES.PRODUCT_STATUS_ACTIVE &&
        product.productStatus !== VARIABLES.PRODUCT_STATUS_TEMPORAL
      ) {
        return false;
      }

      if (product.productTypeId === VARIABLES.PRODUCT_TYPE_1) {
        return (
          product.codigo === VARIABLES.CTS_CODE_FIRST ||
          product.codigo === VARIABLES.CTS_CODE_SECOND
        );
      }

      if (product.productTypeId === VARIABLES.PRODUCT_TYPE_2) {
        if (product.codigo.startsWith(VARIABLES.CTS_START)) {
          const total =
            product.currencyId === VARIABLES.CURRENCY_ID_SOL
              ? product.totalSoles
              : product.totalDolares;
          return total >= 0.01;
        }
        return true;
      }

      if (product.productTypeId === VARIABLES.PRODUCT_TYPE_3) {
        return true;
      }

      return false;
    });
  }


  buildProductRequest = () => REQUEST_PRODUCTS;


  handleErrorDialog() {
    this.notificationService.showXhrErrorMessageTransfer(TEXT_MESSAGE.ERROR);
  }

  private buildHeaderServices(data: any) {
    return {
      CompanyCode: data.code,
      CompanyDocument: data.numberDocument,
      CategoryCode: data.categories[0].code,
    }
  }

  handleHighlightService(item: any): void {
    const me = this;
    const data = this.buildHeaderServices(item);
    me.paymentService.getServices(data).subscribe({
      next: (response: ApiResponse<Service>) => {
        if (response.meta.mensajes[0].codigo === VARIABLES.SUCCESS_CODE) {
          me.handleSuccessHighlightService(response, item);
        } else me.handleErrorDialog();
      },
      error: () => me.handleErrorDialog(),
    });
  }

  handleSuccessHighlightService(response: ApiResponse<Service>, item: any): void {
    
    this.paymentDataService.listServices.set(response.datos);
    this.paymentDataService.selectedCompanyName.set(item.name);
    this.paymentDataService.selectedCategory.set(
      item.categories?.[0]?.description ?? ''
    );

    this.router.navigateByUrl('/home/service-payment/pay-specific-service', {
      replaceUrl: true,
    });
  }
}
