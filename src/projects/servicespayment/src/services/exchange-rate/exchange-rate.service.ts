
import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from 'environments/environment';
import { Observable, of } from 'rxjs';
import { ExchangeRateRequest, ExchangeRateResponse } from '../../models/exchange-rate.model';
@Injectable({
    providedIn: 'root'
})
export class ExchangeRateService {

    private readonly apiUrl: string = environment.apiUrl;
    private readonly apiExchangeRate = `${environment.apiUrl}/bxipn/api/v1/customer-position/exchange/getexchangerate`;

    private readonly http = inject(HttpClient);


    private useMock<T>(mockFn: () => Observable<T>, realFn: () => Observable<T>): Observable<T> {
        return environment.useMocks ? mockFn() : realFn();
    }
    
    getExchangeRate(request: ExchangeRateRequest): Observable<ExchangeRateResponse> {
        return this.useMock(
            () => this.getExchangeRateMock(request),
            () => this.http.post<ExchangeRateResponse>(`${this.apiExchangeRate}`, request)
        )
    }
    
    getExchangeRateMock(request: ExchangeRateRequest): Observable<any> {
        const responseMock = {
            "excecutionSvcResponse": {
                "code": "0",
                "message": "Ejecución con éxito"
            },
            "exchangeRateResponse": {
                "headerResponse": {
                    "responseType": "0",
                    "busResponseCode": "0",
                    "busResponseMessage": "EJECUCION CON EXITO",
                    "srvResponseCode": "0",
                    "srvResponseMessage": "EJECUCION CON EXITO",
                    "messageIdResBus": "localhost:c9021661-9ca7-4b57-9e75-39ef9b1484db"
                },
                "bodyResponse": [
                    {
                        "sourceCurrencyId": 604,
                        "destinationCurrencyId": 978,
                        "sellRate": 4.830013,
                        "buyRate": 3.300007
                    },
                    {
                        "sourceCurrencyId": 604,
                        "destinationCurrencyId": 840,
                        "sellRate": 3.867,
                        "buyRate": 3.345
                    }
                ]
            }
        };
        return of(responseMock);
    }
}
