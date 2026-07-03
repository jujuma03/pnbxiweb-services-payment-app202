import { Component, EventEmitter, inject, OnInit, Output, signal } from '@angular/core';
import { EnrollResponse } from '../../../models/enroll-token.model';
import { ResponseData } from '../../../models/token.model';
import { TokenService } from '../../../services/token/oauht-token-mfa.service';
import { NotificationService } from '../../../services/notification/notification.service';
import { TEXT_MESSAGE } from '../../../constant/text';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-mfa-validate-enroll',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './mfa-validate-enroll.component.html',
})
export class MfaValidateEnrollComponent {
}
