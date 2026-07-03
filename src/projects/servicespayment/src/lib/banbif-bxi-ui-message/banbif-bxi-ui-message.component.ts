import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-banbif-bxi-ui-message',
  standalone: true,
  imports: [],
  templateUrl: './banbif-bxi-ui-message.component.html',
  styleUrl: './banbif-bxi-ui-message.component.scss'
})
export class BanbifBxiUiMessageComponent {
  @Input() message: string = 'Por seguridad deberás confirmar tus operaciones con tu Token Digital.';
}
