import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from 'environments/environment';
import { Observable, of } from 'rxjs';
import { ApiResponse, Company, Service } from '../../models/services.model';
import { HeadersDataDebt, HeadersDataServices } from '../../models/headers.model';
import { ServicePaymentRequest, ServicePaymentResponse } from '../../models/service-payment.model';
import { Debts } from '../../models/debts.model';
import { FrequentOperations } from '../../models/frecuent-operations.model';
import { CategoryItem } from '../../models/categories.model';

@Injectable({
    providedIn: 'root'
})
export class PaymentService {

    private readonly apiUrl: string = environment.apiUrl;
    private readonly apiUrlResource = `${this.apiUrl}/bxipn/api/v2/payments/resourcequery`;
    private readonly apiUrlResourceCompanies = `${this.apiUrl}/bxipn/api/v3/payments/resourcequery`;
    private readonly apiUrlService = `${this.apiUrl}/bxipn/api/v2/payments/payment`;

    constructor(private readonly http: HttpClient,) { }

    private useMock<T>(mockFn: () => Observable<T>, realFn: () => Observable<T>): Observable<T> {
        return environment.useMocks ? mockFn() : realFn();
    }

    private getHeaders(options: { companyName?: string; categoryCode?: string }): HttpHeaders {
        let headers = new HttpHeaders();
        const encodedCompanyName = encodeURIComponent(options?.companyName ?? '');
        const encodedCategoryCode = encodeURIComponent(options?.categoryCode ?? '');
        if (options.companyName) {
            headers = headers.set('CompanyName', encodedCompanyName);
        }

        if (options.categoryCode) {
            headers = headers.set('CategoryCode', encodedCategoryCode);
        }

        return headers;
    }

    private getHeadersServices(data: HeadersDataServices): HttpHeaders {
        const encodedCompanyCode = encodeURIComponent(data?.CompanyCode);
        const encodedCompanyDocument = encodeURIComponent(data?.CompanyDocument);
        const encodedCategoryCode = encodeURIComponent(data?.CategoryCode);
        return new HttpHeaders({
            'CompanyCode': encodedCompanyCode,
            'CompanyDocument': encodedCompanyDocument,
            'CategoryCode': encodedCategoryCode
        });
    }

    private getHeadersPayment(token: string): HttpHeaders {
        return new HttpHeaders({
            'Authorization': token,
        });
    }

    private getHeadersDebt(data: HeadersDataDebt): HttpHeaders {
        const encodedServiceName = encodeURIComponent(data?.ServiceName);
        const encodedCompanyName = encodeURIComponent(data?.CompanyName);

        const encodedSupplyNumber = encodeURIComponent(data?.SupplyNumber);
        const encodedServiceCode = encodeURIComponent(data?.ServiceCode);
        const encodedCompanyDocument = encodeURIComponent(data?.CompanyDocument);
        const encodedCompanyCode = encodeURIComponent(data?.CompanyCode);
        return new HttpHeaders({
            'SupplyNumber': encodedSupplyNumber,
            'ServiceCode': encodedServiceCode,
            'CompanyDocument': encodedCompanyDocument,
            'CompanyCode': encodedCompanyCode,
            'ServiceName': encodedServiceName,
            'CompanyName': encodedCompanyName,
        });
    }

    getCategories(): Observable<ApiResponse<CategoryItem>> {
        return this.useMock(
            () => this.getCategoriesMock(),
            () => this.http.get<ApiResponse<CategoryItem>>(`${this.apiUrlResource}/categories`)
        );
    }

    getCategoriesMock(): Observable<any> {
        const mockResponse = {
            "meta": {
                "mensajes": [
                    {
                        "codigo": "0",
                        "mensaje": "Ejecución de exito",
                        "tipo": "INFORMATION"
                    }
                ],
                "idTransaccion": "e236289b-0ac5-42ae-a21a-16f6a76d086d",
                "resultado": true,
                "timestamp": "20250404 123606"
            },
            "datos": [
                {
                    "code": "P",
                    "description": "Compañías",
                    "iconName": "Compañias"
                },
                {
                    "code": "M",
                    "description": "Municipalidades",
                    "iconName": "municipalidad"
                },
                {
                    "code": "C",
                    "description": "Colegios",
                    "iconName": "colegio.png"
                },
                {
                    "code": "U",
                    "description": "Universidades",
                    "iconName": "universidad.png"
                },
                {
                    "code": "B",
                    "description": "Clubes",
                    "iconName": "club.png"
                },
                {
                    "code": "N",
                    "description": "Nido",
                    "iconName": "nido.png"
                },
                {
                    "code": "S",
                    "description": "Servicios",
                    "iconName": "servicio.png"
                },
                {
                    "code": "I",
                    "description": "Instituto",
                    "iconName": "instituto.png"
                }
            ]
        }
        return of(mockResponse);
    }

    getCompanies(options: { companyName?: string; categoryCode?: string }): Observable<ApiResponse<Company>> {
        return this.useMock(
            () => this.getCompaniesMock(),
            () => this.http.get<ApiResponse<Company>>(
                `${this.apiUrlResourceCompanies}/companies`, { headers: this.getHeaders(options) }));
    }

    getCompaniesMock(): Observable<any> {
        const mockResponse = {
            "meta": {
                "mensajes": [
                    {
                        "codigo": "0",
                        "mensaje": "Ejecución de exito",
                        "tipo": "INFORMATION"
                    }
                ],
                "idTransaccion": "4709dad7-0c12-47b7-a9fd-ae02aa8aa82c",
                "resultado": true,
                "timestamp": "20250410 135635"
            },
            "datos": [
                {
                    "code": "169028",
                    "numberDocument": "20503758114",
                    "name": "Caliddanom",
                    "razonSocial": "Caliddars",
                    "iconName": "",
                    "iconExists": false,
                    "iconBase64": "",
                    "categories": [
                        {
                            "code": "S",
                            "description": "Servicios",
                            "iconName": null
                        }
                    ]
                },
                {
                    "code": "14927",
                    "numberDocument": "20100152356",
                    "name": "Sedapal",
                    "razonSocial": "Servicio De Agus Potable Y Alcantarillado",
                    "iconName": "",
                    "iconExists": false,
                    "iconBase64": "",
                    "categories": [
                        {
                            "code": "S",
                            "description": "Servicios",
                            "iconName": null
                        }
                    ]
                },
                {
                    "code": "7706",
                    "numberDocument": "20331898008",
                    "name": "Luz Del Sur",
                    "razonSocial": "Luz D",
                    "iconName": "",
                    "iconExists": false,
                    "iconBase64": "",
                    "categories": [
                        {
                            "code": "S",
                            "description": "Servicios",
                            "iconName": null
                        }
                    ]
                },
                {
                    "code": "334544",
                    "numberDocument": "20100211034",
                    "name": "Sedapal",
                    "razonSocial": "Sedapal",
                    "iconName": "",
                    "iconExists": false,
                    "iconBase64": "",
                    "categories": [
                        {
                            "code": "S",
                            "description": "Servicios",
                            "iconName": null
                        }
                    ]
                },
                {
                    "code": "20034",
                    "numberDocument": "20106897914",
                    "name": "Entel",
                    "razonSocial": "Entel",
                    "iconName": "",
                    "iconExists": false,
                    "iconBase64": "",
                    "categories": [
                        {
                            "code": "S",
                            "description": "Servicios",
                            "iconName": null
                        }
                    ]
                },
                {
                    "code": "20034",
                    "numberDocument": "20106897914",
                    "name": "Entel",
                    "razonSocial": "Entel",
                    "iconName": "",
                    "iconExists": false,
                    "iconBase64": "",
                    "categories": [
                        {
                            "code": "S",
                            "description": "Servicios",
                            "iconName": null
                        }
                    ]
                },
                {
                    "code": "327961",
                    "numberDocument": "20492092313",
                    "name": "Makro Supermayorista Sa",
                    "razonSocial": "Makro",
                    "iconName": "",
                    "iconExists": false,
                    "iconBase64": "",
                    "categories": [
                        {
                            "code": "S",
                            "description": "Servicios",
                            "iconName": null
                        }
                    ]
                },
                {
                    "code": "774962",
                    "numberDocument": "20103448591",
                    "name": "Epsel",
                    "razonSocial": "Epsel",
                    "iconName": "",
                    "iconExists": false,
                    "iconBase64": "",
                    "categories": [
                        {
                            "code": "S",
                            "description": "Servicios",
                            "iconName": null
                        }
                    ]
                },
                {
                    "code": "17214",
                    "numberDocument": "20106156400",
                    "name": "Electro Dunas Saa",
                    "razonSocial": "Electro Dunas Saa",
                    "iconName": "",
                    "iconExists": false,
                    "iconBase64": "",
                    "categories": [
                        {
                            "code": "S",
                            "description": "Servicios",
                            "iconName": null
                        }
                    ]
                },
                {
                    "code": "19302",
                    "numberDocument": "20129646099",
                    "name": "Electrocentro",
                    "razonSocial": "Electrocentro",
                    "iconName": "",
                    "iconExists": false,
                    "iconBase64": "",
                    "categories": [
                        {
                            "code": "S",
                            "description": "Servicios",
                            "iconName": null
                        }
                    ]
                },
                {
                    "code": "19924",
                    "numberDocument": "20103117560",
                    "name": "Electro Norte S A",
                    "razonSocial": "Electro Norte S A",
                    "iconName": "",
                    "iconExists": false,
                    "iconBase64": "",
                    "categories": [
                        {
                            "code": "S",
                            "description": "Servicios",
                            "iconName": null
                        }
                    ]
                },
                {
                    "code": "19923",
                    "numberDocument": "20102708394",
                    "name": "Electro Noroeste Sa",
                    "razonSocial": "Electro Noroeste Sa",
                    "iconName": "",
                    "iconExists": false,
                    "iconBase64": "",
                    "categories": [
                        {
                            "code": "S",
                            "description": "Servicios",
                            "iconName": null
                        }
                    ]
                },
                {
                    "code": "2419902",
                    "numberDocument": "20608314718",
                    "name": "Paycash",
                    "razonSocial": "Red Efectiva Peru Sac",
                    "iconName": "",
                    "iconExists": false,
                    "iconBase64": "",
                    "categories": [
                        {
                            "code": "S",
                            "description": "Servicios",
                            "iconName": null
                        }
                    ]
                },
                {
                    "code": "169028",
                    "numberDocument": "20519485487",
                    "name": "Contugas",
                    "razonSocial": "Contugas Sac",
                    "iconName": "",
                    "iconExists": false,
                    "iconBase64": "",
                    "categories": [
                        {
                            "code": "S",
                            "description": "Servicios",
                            "iconName": null
                        }
                    ]
                },
                {
                    "code": "27270",
                    "numberDocument": "20521233991",
                    "name": "Win Peru",
                    "razonSocial": "Win Net Telecom S.a.c",
                    "iconName": "",
                    "iconExists": false,
                    "iconBase64": "",
                    "categories": [
                        {
                            "code": "S",
                            "description": "Servicios",
                            "iconName": null
                        }
                    ]
                },
                {
                    "code": "163053 ",
                    "numberDocument": "20100188628",
                    "name": "Seal",
                    "razonSocial": "Seal",
                    "iconName": "",
                    "iconExists": false,
                    "iconBase64": "",
                    "categories": [
                        {
                            "code": "S",
                            "description": "Servicios",
                            "iconName": null
                        }
                    ]
                }
            ]
        }
        return of(mockResponse);
    }

    getHighLightsCompanies(): Observable<any> {
        const response = {
            "meta": {
                "mensajes": [
                    {
                        "codigo": "0",
                        "mensaje": "Ejecución de exito",
                        "tipo": "INFORMATION"
                    }
                ],
                "idTransaccion": "4709dad7-0c12-47b7-a9fd-ae02aa8aa82c",
                "resultado": true,
                "timestamp": "20250410 135635"
            },
            "datos": [
                {
                    "name": "Claro",
                    "code": "27270",
                    "numberDocument": "20467534026",
                    "categories": [
                        {
                            "code": "P",
                            "description": "Compañias",
                            "iconName": null
                        }
                    ],
                    "iconName": "claro-icon.png"
                },
                {
                    "name": "Movistar",
                    "code": "668",
                    "numberDocument": "20100017491",
                    "categories": [
                        {
                            "code": "P",
                            "description": "Compañias",
                            "iconName": null
                        }
                    ],
                    "iconName": "movistar-icon.png"
                },
                {
                    "name": "Entel",
                    "code": "20034",
                    "numberDocument": "20106897914",
                    "categories": [
                        {
                            "code": "P",
                            "description": "Compañias",
                            "iconName": null
                        }
                    ],
                    "iconName": "entel-icon.png"
                },
                {
                    "name": "Sedapal",
                    "code": "14927",
                    "numberDocument": "20100152356",
                    "categories": [
                        {
                            "code": "P",
                            "description": "Compañias",
                            "iconName": null
                        }
                    ],
                    "iconName": "sedapal-icon.png"
                },
                {
                    "name": "Calidda",
                    "code": "169028",
                    "numberDocument": "20503758114",
                    "categories": [
                        {
                            "code": "P",
                            "description": "Compañias",
                            "iconName": null
                        }
                    ],
                    "iconName": "calidda-icon.png"
                },
                {
                    "name": "Pluz Energia",
                    "code": "5451",
                    "numberDocument": "20269985900",
                    "categories": [
                        {
                            "code": "P",
                            "description": "Compañias",
                            "iconName": null
                        }
                    ],
                    "iconName": "pluz-icon.png"
                },
                {
                    "name": "Luz del Sur",
                    "code": "7706",
                    "numberDocument": "20331898008",
                    "categories": [
                        {
                            "code": "P",
                            "description": "Compañias",
                            "iconName": null
                        }
                    ],
                    "iconName": "luz-del-sur-icon.png"
                },
                {
                    "name": "Electro norte",
                    "code": "19924",
                    "numberDocument": "20103117560",
                    "categories": [
                        {
                            "code": "P",
                            "description": "Compañias",
                            "iconName": null
                        }
                    ],
                    "iconName": "electro-norte-icon.png"
                }
            ]
        }
        return of(response);
    }

    getServices(data: HeadersDataServices): Observable<ApiResponse<Service>> {
        return this.useMock(
            () => this.getServicesMock(),
            () => this.http.get<ApiResponse<Service>>(`${this.apiUrlResourceCompanies}/services`, { headers: this.getHeadersServices(data) })
        );
    }

    getServicesMock(): Observable<any> {
        const mockResponse = {
            "meta": {
                "mensajes": [
                    {
                        "codigo": "0",
                        "mensaje": "Ejecución de exito",
                        "tipo": "INFORMATION"
                    }
                ],
                "idTransaccion": "7e3571a5-cf6d-4638-88e0-c38d519a4fdb",
                "resultado": true,
                "timestamp": "20250410 135932"
            },
            "datos": [
                {
                    "idService": 0,
                    "code": "176",
                    "description": "Servicio Proof Test",
                    "company": {
                        "code": "19924",
                        "document": "20103117560",
                        "name": "Electro Norte S A"
                    },
                    "field": [
                        {
                            "idField": 93,
                            "idService": 99,
                            "description": "número de suministro",
                            "alias": "Ingrese número de suministro",
                            "size": 15,
                            "regularExpression": "^[A-Za-z0-9]+$"
                        },
                        {
                            "idField": 92,
                            "idService": 107,
                            "description": "número de suministro",
                            "alias": "Ingrese número de suministro",
                            "size": 15,
                            "regularExpression": "^[A-Za-z0-9]+$"
                        }
                    ]
                },
                {
                    "idService": 1,
                    "code": "176",
                    "description": "Servicio",
                    "company": {
                        "code": "19924",
                        "document": "20103117560",
                        "name": "Electro Norte S A"
                    },
                    "field": [
                        {
                            "idField": 93,
                            "idService": 99,
                            "description": "número de suministro",
                            "alias": "Ingrese número de suministro",
                            "size": 15,
                            "regularExpression": "^[A-Za-z0-9]+$"
                        },
                        {
                            "idField": 92,
                            "idService": 107,
                            "description": "número de suministro",
                            "alias": "Ingrese número de suministro",
                            "size": 15,
                            "regularExpression": "^[A-Za-z0-9]+$"
                        }
                    ]
                },
            ]
        }
        return of(mockResponse);
    }

    getDebts(data: HeadersDataDebt): Observable<ApiResponse<Debts>> {
        return this.useMock(
            () => this.getDebtsMock(),
            () => this.http.get<ApiResponse<Debts>>(`${this.apiUrlService}/debt`, { headers: this.getHeadersDebt(data) })
        );
    }

    getDebtsMock(): Observable<any> {
        const mockResponse = {
            "meta": {
                "mensajes": [
                    {
                        "codigo": "0",
                        "mensaje": "Ejecución de exito",
                        "tipo": "INFORMATION"
                    }
                ],
                "idTransaccion": "bf85c40e-7009-440d-b5a4-dad0254c1515",
                "resultado": true,
                "timestamp": "20250826 095437"
            },
            "datos": [
                {
                    "queryId": 124785,
                    "expirationDate": "2025-08-26T00:00:00",
                    "expirationDateFormat": "26 de agosto del 2025",
                    "isExpiredDate": false,
                    "company": {
                        "code": "20100049181",
                        "document": "20100049181",
                        "name": "Tai Loy Sa"
                    },
                    "additionalData": [
                        {
                            "name": "Nombre",
                            "value": "000000000"
                        }
                    ],
                    "document": {
                        "number": "20250826095438075484"
                    },
                    "client": {
                        "id": "000000000"
                    },
                    "agreement": {
                        "code": "3011",
                        "name": "Cuota Soles"
                    },
                    "originalBalanceAmount": 0,
                    "originalDiscountAmount": 0,
                    "originalPenaltyAmount": 0,
                    "originalOverdueAmount": 0,
                    "originalInterestAmount": 0,
                    "originalAdjustmentAmount": 0,
                    "originalTotalAmount": 0,
                    "destinationBalanceAmount": 0,
                    "destinationDiscountAmount": 0,
                    "destinationPenaltyAmount": 0,
                    "destinationOverdueAmount": 0,
                    "destinationInterestAmount": 0,
                    "destinationAdjustmentAmount": 0,
                    "destinationTotalAmount": 0,
                    "DestinationTotalAmountFormat": "0.00",
                    "commissionClient": 0,
                    "invoiceDate": "2025-08-26T00:00:00",
                    "currency": "SOL",
                    "serviceName": "Cuota Soles",
                    "exchangeRate": {
                        "amount": 0,
                        "amountFormat": null,
                        "changeType": 0,
                        "changeTypeFormat": null
                    },
                    "inputAmount": 0,
                    "inputAmountFormat": null,
                    "inputCurrencyFormat": null
                }
            ]
        }
        return of(mockResponse);
    }

    getRecentOperations(): Observable<ApiResponse<FrequentOperations>> {
        return this.useMock(
            () => this.getRecentOperationsMock(),
            () => this.http.get<ApiResponse<FrequentOperations>>(`${this.apiUrlService}/recent-operation`)
        );
    }

    getRecentOperationsMock(): Observable<any> {
        const mockResponse = {
            "meta": {
                "mensajes": [
                    {
                        "codigo": "0",
                        "mensaje": "Ejecución de exito",
                        "tipo": "INFORMATION"
                    }
                ],
                "idTransaccion": "bef1f972-d972-45d2-84cd-73f26bbfa005",
                "resultado": true,
                "timestamp": "20250416 210952"
            },
            "datos": [
                {
                    "code": 1,
                    "companyCode": "20608314718",
                    "companyName": "Paycash",
                    "companyDocument": "20608314718",
                    "serviceCode": "177",
                    "serviceName": "Paycash",
                    "supplyNumber": "41734995770821",
                    "operationDate": "2025-02-12 15:22:26"
                },
                {
                    "code": 2,
                    "companyCode": "20454073143",
                    "companyName": "La Positiva Vida Seguros Y Reaseguros",
                    "companyDocument": "20454073143",
                    "serviceCode": "185",
                    "serviceName": "Vida Sctr Sol",
                    "supplyNumber": "80858970",
                    "operationDate": "2025-01-16 18:32:42"
                },
                {
                    "code": 3,
                    "companyCode": "20608314718",
                    "companyName": "Paycash",
                    "companyDocument": "20608314718",
                    "serviceCode": "177",
                    "serviceName": "Paycash",
                    "supplyNumber": "41724971350994",
                    "operationDate": "2025-01-16 14:38:55"
                },
                {
                    "code": 4,
                    "companyCode": "20608314718",
                    "companyName": "Paycash",
                    "companyDocument": "20608314718",
                    "serviceCode": "177",
                    "serviceName": "Paycash",
                    "supplyNumber": "41724971399596",
                    "operationDate": "2024-12-23 10:47:12"
                },
                {
                    "code": 5,
                    "companyCode": "",
                    "companyName": "Paycash",
                    "companyDocument": "20608314718",
                    "serviceCode": "177",
                    "serviceName": "Paycash",
                    "supplyNumber": "41724971468979",
                    "operationDate": "2024-12-19 09:23:22"
                }
            ]
        }
        return of(mockResponse);
    }

    saveServicePayment(request: ServicePaymentRequest, token: string): Observable<ApiResponse<ServicePaymentResponse>> {
        return this.useMock(
            () => this.saveServicePaymentMock(),
            () => {
                const headers = this.getHeadersPayment(token);
                return this.http.post<ApiResponse<ServicePaymentResponse>>(`${this.apiUrlService}/execute-payment`, request, { headers })
            }
        );
    }

    saveServicePaymentOF(request: ServicePaymentRequest): Observable<ApiResponse<ServicePaymentResponse>> {
        return this.useMock(
            () => this.saveServicePaymentMock(),
            () => {
                const headers = new HttpHeaders({
                    'X-Skip-Spinner': 'true'
                });
                return this.http.post<ApiResponse<ServicePaymentResponse>>(`${this.apiUrlService}/execute-payment`, request, { headers })
            }
        );
    }

    saveServicePaymentMock(): Observable<any> {
        const mockResponse = {
            "meta": {
                "mensajes": [
                    {
                        "codigo": "0",
                        "mensaje": "Ejecución de exito",
                        "tipo": "INFORMATION"
                    }
                ],
                "idTransaccion": "5e3c8826-66d5-4912-857b-5a45bec95fa7",
                "resultado": true,
                "timestamp": "20250415 102941"
            },
            "datos": {
                "receipt": "",
                "paymentNumber": "143249",
                "paymentDate": "2025-04-15 10:29:38",
                "currency": "SOL",
                "payments": [
                    {
                        "operationType": "PAGO_TOTAL_CUOTA",
                        "accountCharge": "008030715609",
                        "amount": 4200.40
                    }
                ],
                "isOFSavedSuccessfully": true,
                "chargeAmount": "",
                "changeType": 0,
                "changeTypeFormat": ""
            }
        }
        return of(mockResponse);
    }
}
