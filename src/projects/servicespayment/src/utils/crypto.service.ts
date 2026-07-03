import { Injectable } from '@angular/core';
import * as CryptoJS from 'crypto-js';
import { KEYS } from '../constant/text';

@Injectable({ providedIn: 'root' })
export class CryptoService {
    private readonly k37119v3k37 = KEYS._7OK3N;

    encrypt(data: string): string {
        return CryptoJS.AES.encrypt(data, this.k37119v3k37).toString();
    }

    decrypt(cipherText: string): string {
        const bytes = CryptoJS.AES.decrypt(cipherText, this.k37119v3k37);
        return bytes.toString(CryptoJS.enc.Utf8);
    }
}
