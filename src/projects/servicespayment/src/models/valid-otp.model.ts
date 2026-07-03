export interface ValidateOtpResponse {
  meta: Meta;
  datos: OtpResponse;
}

export interface Meta {
  mensajes: Mensaje[];
  idTransaccion: string;
  resultado: boolean;
  timestamp: string;
}

export interface Mensaje {
  codigo: string;
  mensaje: string;
  tipo: string;
}

export interface OtpResponse {
  access_token: string;
  scope: string | null;
  expires_in: number;
  token_type: string;
}


export interface ValidateEnrollResponse {
  meta: {
    mensajes: {
      codigo: string;
      mensaje: string;
      tipo: string;
    }[];
    idTransaccion: string;
    resultado: boolean;
    timestamp: string;
  };
  datos: {
    validAuthenticator: boolean;
    validAppMetadata: boolean;
    deviceInfo: any | null;
    affiliationInfo: {
      temporaryBlock: boolean;
      oneDayBlock: boolean;
      ciamBlock: boolean;
      numberOfAttempts: number;
      dailyNumberOfAttempts: number;
    };
  };
}

export interface MfaResponse {
  meta: {
    mensajes: {
      codigo: string;
      mensaje: string;
      tipo: string;
    }[];
    idTransaccion: string;
    resultado: boolean;
    timestamp: string;
  };
  datos: string;
}
