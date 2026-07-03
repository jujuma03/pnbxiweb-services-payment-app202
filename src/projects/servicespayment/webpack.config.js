const dotenv = require('dotenv');
const path = require("path");

const env = process.env.ENVIRONMENT || 'local';
const envPath = env === 'local' ? '../../env/.env'
  : `../../env/.env.${env}`;
dotenv.config({ path: path.resolve(__dirname, envPath) });

const { shareAll, withModuleFederationPlugin } = require('@angular-architects/module-federation/webpack');

const ServicePaymentFederationConfigPlugin = withModuleFederationPlugin({

  name: 'mfServicePayment',

  exposes: {
    './ServicesPaymentModule': './projects/servicespayment/src/components/services-payment/services-payment.module.ts',
  },

  shared: {
    ...shareAll({ singleton: true, strictVersion: true, requiredVersion: 'auto' }),
    '@auth0/auth0-angular': { singleton: true },
  },

});

ServicePaymentFederationConfigPlugin.output.publicPath = `${process.env.MF_SERVICES_PAYMENT_URL}`
module.exports = ServicePaymentFederationConfigPlugin;