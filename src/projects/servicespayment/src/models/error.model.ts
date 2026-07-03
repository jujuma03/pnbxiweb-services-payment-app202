export interface HttpError {
    headers: Headers;
    status: number;
    statusText: string;
    url: string;
    ok: boolean;
    name: string;
    message: string;
    error: ErrorDetail;
}

export interface Headers {
    normalizedNames: Record<string, unknown>;
    lazyUpdate: null | unknown;
}

export interface ErrorDetail {
    message: string;
}
