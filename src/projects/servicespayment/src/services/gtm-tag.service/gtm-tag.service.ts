import { Injectable } from '@angular/core';
import { GoogleTagManagerService } from 'angular-google-tag-manager';
import { UserFacadeService } from '../../core/facade/user-facade.service';

@Injectable({
    providedIn: 'root'
})
export class GtmTagService {

  constructor(
    private readonly gtmService: GoogleTagManagerService,
    private readonly userFacade: UserFacadeService
  ) { }

  /**
   * Envía un tag dinámico a Google Tag Manager.
   * @param gtmTag Objeto dinámico con los datos a enviar.
   */

  private handleTagPush(gtmTag: any): void {
    if (!gtmTag || typeof gtmTag !== 'object') {
        console.error('Error: El objeto GTM Tag no es válido:', gtmTag);
        return;
    }

    try {
        this.gtmService.pushTag(gtmTag);
    } catch (err) {
        console.error('Error al enviar el tag a GTM:', err);
    }
  }

  pushTagService(partialTag: any){
    const rawUserId = this.userFacade.getUserId();
    const formattedUserId = rawUserId
    .split('')
    .join('_');

    const gtmTag = {
      ...partialTag,
      user_id: formattedUserId,
      url: window.location.href,
      pagePath: window.location.pathname,
    };
    this.handleTagPush(gtmTag);
  }

  pushTag(partialTag: any) {
        const rawUserId = this.userFacade?.getUserId() ?? '';
        const formattedUserId = rawUserId.split('').join('_');

        const gtmTag = {
            ...partialTag,
            user_id: formattedUserId,
            url: window.location.href,
            pagePath: window.location.pathname,
        };
        this.handleTagPush(gtmTag);
    }

}

