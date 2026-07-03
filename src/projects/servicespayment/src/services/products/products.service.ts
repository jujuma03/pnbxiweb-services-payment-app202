import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { environment } from 'environments/environment';
import { ProductsRequest, ProductsResponse } from '../../models/products.model';
import { TEXT } from '../../constant/text';

@Injectable({
    providedIn: 'root',
})
export class ProductService {

    public productsLoaded = false;
    private readonly apiUrlPrdAf = `${environment.apiUrl}/bxipn/api/v3/customer-position/products/getproducts-afilliation`;

    constructor(private readonly http: HttpClient) { }

    private useMock<T>(mockFn: () => Observable<T>, realFn: () => Observable<T>): Observable<T> {
        return environment.useMocks ? mockFn() : realFn();
    }

    getProducts(product: ProductsRequest): Observable<ProductsResponse> {
        return this.useMock(
            () => this.getProductsMock(product),
            () => {
                const headers = new HttpHeaders({
                    'funcionality': TEXT.OTHER_MGS_FUNCTIONALITY,
                });

                return this.http.post<ProductsResponse>(this.apiUrlPrdAf, product, { headers });
            }
        )
    }

    getProductsMock(request: any): Observable<any> {
        const mock: ProductsResponse = {
            "meta": {
                "mensajes": [
                    {
                        "codigo": "CUPO0026",
                        "mensaje": "Consulta de productos de capa exitosa.",
                        "tipo": "INFO"
                    }
                ],
                "totalRegistros": 0,
                "transaccionid": "5c9e9922-c857-4000-bbcc-08a39626236b",
                "timestamp": "",
                "numeroPaginaSiguiente": 0,
                "numeroTotalPaginas": 0,
                "resultado": true
            },
            "datos": {
                "cuentasEstadoSolesT": 0,
                "lstProducto": [
                    {
                        "codigo": "ACDS",
                        "tipo": {
                            "codigo": "",
                            "descripcion": ""
                        },
                        "grupo": {
                            "codigo": "",
                            "descripcion": "",
                            "saldoSoles": 5241.19,
                            "saldoDolares": 0
                        },
                        "descripcion": "Cuenta Ahorro",
                        "moneda": "SOL",
                        "cuenta": {
                            "numero": "008033881267",
                            "cci": "03810010803388126741",
                            "agencia": ""
                        },
                        "cuentaContable": 0,
                        "montoLinea": 5241.19,
                        "saldoDeuda": 5241.19,
                        "bloqueosCuenta": "",
                        "fechaEmision": "",
                        "fechaVencimiento": null,
                        "totalSoles": 5241.19,
                        "totalDolares": 0,
                        "productStatus": "A",
                        "currencyId": 604,
                        "productTypeId": 2
                    },
                    {
                        "codigo": "ACGD",
                        "tipo": {
                            "codigo": "",
                            "descripcion": ""
                        },
                        "grupo": {
                            "codigo": "",
                            "descripcion": "",
                            "saldoSoles": 0,
                            "saldoDolares": 284
                        },
                        "descripcion": "Cuenta Ahorro Genial",
                        "moneda": "USD",
                        "cuenta": {
                            "numero": "008033881518",
                            "cci": "03810020803388151846",
                            "agencia": ""
                        },
                        "cuentaContable": 0,
                        "montoLinea": 284,
                        "saldoDeuda": 284,
                        "bloqueosCuenta": "",
                        "fechaEmision": "",
                        "fechaVencimiento": null,
                        "totalSoles": 0,
                        "totalDolares": 284,
                        "productStatus": "A",
                        "currencyId": 840,
                        "productTypeId": 2
                    },
                    {
                        "codigo": "ASGS",
                        "tipo": {
                            "codigo": "",
                            "descripcion": ""
                        },
                        "grupo": {
                            "codigo": "",
                            "descripcion": "",
                            "saldoSoles": 67196,
                            "saldoDolares": 0
                        },
                        "descripcion": "Cuenta Sueldo Genial",
                        "moneda": "SOL",
                        "cuenta": {
                            "numero": "008033878002",
                            "cci": "03810010803387800247",
                            "agencia": ""
                        },
                        "cuentaContable": 0,
                        "montoLinea": 67196,
                        "saldoDeuda": 67196,
                        "bloqueosCuenta": "",
                        "fechaEmision": "",
                        "fechaVencimiento": null,
                        "totalSoles": 67196,
                        "totalDolares": 0,
                        "productStatus": "A",
                        "currencyId": 604,
                        "productTypeId": 2
                    },
                    {
                        "codigo": "CCND",
                        "tipo": {
                            "codigo": "",
                            "descripcion": ""
                        },
                        "grupo": {
                            "codigo": "",
                            "descripcion": "",
                            "saldoSoles": 0,
                            "saldoDolares": 1550.99
                        },
                        "descripcion": "Cuenta corriente",
                        "moneda": "USD",
                        "cuenta": {
                            "numero": "007000834862",
                            "cci": "03810020700083486246",
                            "agencia": ""
                        },
                        "cuentaContable": 0,
                        "montoLinea": 1550.99,
                        "saldoDeuda": 1550.99,
                        "bloqueosCuenta": "",
                        "fechaEmision": "",
                        "fechaVencimiento": null,
                        "totalSoles": 0,
                        "totalDolares": 1550.99,
                        "productStatus": "A",
                        "currencyId": 840,
                        "productTypeId": 1
                    },
                    {
                        "codigo": "CCNS",
                        "tipo": {
                            "codigo": "",
                            "descripcion": ""
                        },
                        "grupo": {
                            "codigo": "",
                            "descripcion": "",
                            "saldoSoles": 8888.82,
                            "saldoDolares": 0
                        },
                        "descripcion": "Cuenta corriente",
                        "moneda": "SOL",
                        "cuenta": {
                            "numero": "007000834765",
                            "cci": "03810010700083476542",
                            "agencia": ""
                        },
                        "cuentaContable": 0,
                        "montoLinea": 8888.82,
                        "saldoDeuda": 8888.82,
                        "bloqueosCuenta": "",
                        "fechaEmision": "",
                        "fechaVencimiento": null,
                        "totalSoles": 8888.82,
                        "totalDolares": 0,
                        "productStatus": "A",
                        "currencyId": 604,
                        "productTypeId": 1
                    },
                    {
                        "codigo": "CCNS",
                        "tipo": {
                            "codigo": "",
                            "descripcion": ""
                        },
                        "grupo": {
                            "codigo": "",
                            "descripcion": "",
                            "saldoSoles": 4500,
                            "saldoDolares": 0
                        },
                        "descripcion": "Cuenta corriente",
                        "moneda": "SOL",
                        "cuenta": {
                            "numero": "007000834870",
                            "cci": "03810010700083487040",
                            "agencia": ""
                        },
                        "cuentaContable": 0,
                        "montoLinea": 4500,
                        "saldoDeuda": 4500,
                        "bloqueosCuenta": "",
                        "fechaEmision": "",
                        "fechaVencimiento": null,
                        "totalSoles": 4500,
                        "totalDolares": 0,
                        "productStatus": "A",
                        "currencyId": 604,
                        "productTypeId": 1
                    },
                    {
                        "codigo": "049160",
                        "tipo": {
                            "codigo": "",
                            "descripcion": ""
                        },
                        "grupo": {
                            "codigo": "",
                            "descripcion": "",
                            "saldoSoles": 0,
                            "saldoDolares": 99875
                        },
                        "descripcion": "T.c. Visa Clasica",
                        "moneda": "USD",
                        "cuenta": {
                            "numero": "491606******8893",
                            "cci": "",
                            "agencia": ""
                        },
                        "cuentaContable": 0,
                        "montoLinea": 99875,
                        "saldoDeuda": 99875,
                        "bloqueosCuenta": "",
                        "fechaEmision": "",
                        "fechaVencimiento": null,
                        "totalSoles": 0,
                        "totalDolares": 99875,
                        "productStatus": "A",
                        "currencyId": 840,
                        "productTypeId": 3
                    }
                ],
            }
        }
        return of(mock);
    }
}
