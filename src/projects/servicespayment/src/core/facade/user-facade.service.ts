import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { UserStoreService } from '../store/user-store.service';

@Injectable({
  providedIn: 'root'
})
export class UserFacadeService {
  userId$: Observable<string>;

  constructor(
    private userStore: UserStoreService,
  ) {
    this.userId$ = this.userStore.userId$;
   }

   setUserId(id: string): void {
    this.userStore.setUserId(id);
  }

  getUserId(): string {
    return this.userStore.getUserId();
  }

  clearUserId(): void {
    this.userStore.clearUserId();
  }

}
