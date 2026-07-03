import { Injectable, signal } from '@angular/core';
import { Service } from '../../models/services.model';
import { ConfirmData, Debts } from '../../models/debts.model';
import { Producto } from '../../models/products.model';

@Injectable({
  providedIn: 'root'
})
export class PaymentDataService {
  public listDebts = signal<Debts[]>([]);
  public listServices = signal<Service[]>([]);
  public supplyNumberInput = signal<string>('');
  public selectedServiceItem = signal<Service | null>(null);
  public selectedCompanyName = signal<string>('');
  public selectedCategory = signal<string>('');
  public confirmDetailData = signal<ConfirmData | null>(null);
  public selectedAccountList = signal<Producto | null>(null);
  public origin = signal<string>('');

  clearData() {
    const me = this;
    me.listServices.set([]);
    me.listDebts.set([]);
    me.supplyNumberInput.set('');
    me.selectedServiceItem.set(null);
    me.selectedCompanyName.set('');
    me.selectedCategory.set('');
    me.confirmDetailData.set(null);
    me.selectedAccountList.set(null);
    me.origin.set('');
  }
}
