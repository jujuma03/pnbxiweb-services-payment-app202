import { Injectable, signal, computed } from '@angular/core';
import { VARIABLES } from '../../constant/text';
import { Producto, ProductsRequest } from '../../models/products.model';
import { map, Observable, of, tap } from 'rxjs';
import { ProductService } from '../products/products.service';

@Injectable({
  providedIn: 'root',
})
export class ProductStoreService {
  private readonly productsSignal = signal<Producto[]>([]);
  public readonly products = this.productsSignal.asReadonly();
  public readonly allProductsInvalid = computed(
    () =>
      this.productsSignal().length > 0 &&
      this.productsSignal().every(
        p => p.productStatus === VARIABLES.PRODUCT_STATUS_TEMPORAL,
      ),
  );

  constructor(private readonly productService: ProductService) {}

  setProducts(products: Producto[]) {
    this.productsSignal.set(products);
  }

  clearProducts() {
    this.productsSignal.set([]);
  }

  loadProductsIfNeeded(request: ProductsRequest): Observable<Producto[]> {
    if (this.productsSignal().length > 0) {
      return of(this.productsSignal());
    }

    return this.productService.getProducts(request).pipe(
      map(response => response.datos?.lstProducto || []),
      tap(products => this.setProducts(products))
    );
  }
}
