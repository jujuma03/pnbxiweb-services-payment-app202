import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class UserStoreService {
  private userId = new BehaviorSubject<string>('');
  userId$ = this.userId.asObservable();

  setUserId(id: string): void {
    this.userId.next(id);
  }

  getUserId(): string {
    return this.userId.value;
  }

  clearUserId(): void {
    this.userId.next('');
  }
}
