import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BanbifBxiUiActionButtonsComponent } from './banbif-bxi-ui-action-buttons/banbif-bxi-ui-action-buttons.component';
import { BanbifBxiUiMessageComponent } from './banbif-bxi-ui-message/banbif-bxi-ui-message.component';
import { BanbifBxiUiTitleComponent } from './banbif-bxi-ui-title/banbif-bxi-ui-title.component';
import { BanbifBxiUiFormsDesignComponent } from './banbif-bxi-ui-forms-design/banbif-bxi-ui-forms-design.component';

@NgModule({
  declarations: [],
  imports: [
    CommonModule,
    BanbifBxiUiMessageComponent,
    BanbifBxiUiActionButtonsComponent,
    BanbifBxiUiTitleComponent,
    BanbifBxiUiFormsDesignComponent,
  ],
  exports: [
    BanbifBxiUiMessageComponent,
    BanbifBxiUiActionButtonsComponent,
    BanbifBxiUiTitleComponent,
    BanbifBxiUiFormsDesignComponent,
  ]
})
export class BanbifBxiUiModule { }
