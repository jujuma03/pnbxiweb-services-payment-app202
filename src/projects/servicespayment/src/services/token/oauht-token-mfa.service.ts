import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { environment } from '../../../../../environments/environment';
import { MfaResponse, ValidateEnrollResponse, ValidateOtpResponse } from '../../models/valid-otp.model';

@Injectable({
    providedIn: 'root'
})
export class TokenService {

    private readonly apiUrl = environment.apiUrl;
    private readonly apiUrlGetMfa = `${this.apiUrl}/bxipn/api/v2/payments/auth`;
    private readonly apiUrlValidateOtp = `${this.apiUrl}/bxipn/api/v2/payments/auth/validate-otp`;
    private readonly apiUrlEnroll = `${this.apiUrl}/bxipn/api/v2/mfa/auth/validate-enroll`;

    constructor(
        private readonly http: HttpClient,
    ) { }

    private useMock<T>(mockFn: () => Observable<T>, realFn: () => Observable<T>): Observable<T> {
        return environment.useMocks ? mockFn() : realFn();
    }

    getMfaToken(): Observable<MfaResponse> {
        return this.useMock(
            () => this.getMfaTokenMock(),
            () => {
                return this.http.get<MfaResponse>(`${this.apiUrlGetMfa}/mfa`);
            }
        )
    }

    getMfaTokenMock(): Observable<any> {
        const mockResponse = {
            "meta": {
                "mensajes": [
                    {
                        "codigo": "0",
                        "mensaje": "Ejecución con éxito.",
                        "tipo": "INFORMATION"
                    }
                ],
                "idTransaccion": "8ed7ee8a-cf86-41dd-ba9e-993b656ff8c9...",
                "resultado": true,
                "timestamp": "20250102 151541"
            },
            "datos": "Fe26.2*SERVER_17346646FNbapEVZac..."
        };
        return of(mockResponse);
    }

    validateOtp(mfaToken: string, otp: string): Observable<ValidateOtpResponse> {
        return this.useMock(
            () => this.validateOtpMock(mfaToken, otp),
            () => {
                const headers = new HttpHeaders({
                    'MfaToken': mfaToken,
                });

                const body = { otp };
                return this.http.post<ValidateOtpResponse>(this.apiUrlValidateOtp, body, { headers });
            }
        )
    }

    validateOtpMock(mfaToken: string, otp: string) {
        const mockResponse = {
            "meta": {
                "mensajes": [
                    {
                        "codigo": "0",
                        "mensaje": "Ejecución de exito",
                        "tipo": "INFORMATION"
                    }
                ],
                "idTransaccion": "3c1bfe0d-6946-4f4c-b123-e1303f1580ad",
                "resultado": true,
                "timestamp": "20250414 163726"
            },
            "datos": {
                "access_token": "..---cHOX6nAfY5hloHrwnL9w",
                "scope": null,
                "expires_in": 300,
                "token_type": "Bearer"
            }
        }
        return of(mockResponse);
    }

    validateEnroll(mfaToken: string): Observable<ValidateEnrollResponse> {
        return this.useMock(
            () => this.validateEnrollMock(mfaToken),
            () => {

                const headers = new HttpHeaders({
                    'MfaToken': mfaToken,
                });
                return this.http.get<ValidateEnrollResponse>(`${this.apiUrlEnroll}`, { headers });
            }
        )
    }

    validateEnrollMock(mfaToken: string) {
        const mockResponse = {
            "meta": {
                "mensajes": [
                    {
                        "codigo": "0",
                        "mensaje": "Ejecución con éxito.",
                        "tipo": "INFORMATION"
                    }
                ],
                "idTransaccion": "50558301-8f32-4191-ad00-fb1e96a25576",
                "resultado": true,
                "timestamp": "20250111 152933"
            },
            "datos": {
                "validAuthenticator": true, // true or false para saber si esta enrollado
                "validAppMetadata": false,
                "deviceInfo": null,
                "affiliationInfo": {
                    "temporaryBlock": false,
                    "oneDayBlock": false,
                    "ciamBlock": false,
                    "numberOfAttempts": 0,
                    "dailyNumberOfAttempts": 0
                }
            }
        };
        return of(mockResponse);
    }
}