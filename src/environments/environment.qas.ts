const baseUrl = 'https://digitalchannels-apig.qa.banbif.com.pe';
const baseUrlImg = 'https://bancadigital.qas.banbif.com.pe';
const authBaseUrl = 'login-pn.qa.banbif.com.pe';

export const environment = {
    production: false,
    apiUrl: baseUrl,
    useMocks: false,
    urlImg: baseUrlImg,
    auth: {
        domain: authBaseUrl,
        clientId: 'i9rj0NVtUZDt7imOujllNc7HhsVt8Keh',
        audience: 'https://digitalchannels-apig.qa.banbif.com.pe/Initialize',
    },
    apiId: 'x-banbif-apigateway-api-id',
    channelCode: '202',
    publickeypem: '-----BEGIN PUBLIC KEY----- MIIBIjANBgkqhkiG9w0BAQEFAAOCAQ8AMIIBCgKCAQEA3qQwA95Voe9YJrVNvd87 3DnkdoUEJwCQkbABMHeV1tDKnDGe2LF0bYZzp07iXka9uvBrNEHKXmFZrl7gclhI w/o3eISX0G+TCLoiY1rIFKvt0CDGgQZg3Iql8fhTRJUQ1fgdv/yoFlPIb/gldv/5 iQ5KZSVwX2Z2OQ2fclaIM5OoQ1LpUAomFlQWm6vWJBx8aPAhIjL4zie06FLJh+r+ nD2dKzl1EMFs5qTAU4aJmOSILSO11zgxO38+/QlfosSlGFZ7sHK+CU3MwbCq4mOw 0tOAjiVNLhhYQD7Q34UQhZmYWnbnPDEwFAjnWwa+5INb0oAH7J742bfBgqMOMERd 6QIDAQAB -----END PUBLIC KEY-----',
    gtmId: 'GTM-TNWPH7D5',
    gaId: 'G-XKZXF2TBPH',
    newrelic: 'qas',
};
