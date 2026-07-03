export interface AlertModalOptions {
    title: string;
    message: string;
    textButton?: string;
    isnavigate?: boolean;
    primaryButtonText?: string;
    secondaryButtonText?: string;
    showSecondaryButton?: boolean;
    showPrimaryButton?: boolean;
    image?: string;
    route?: string;
    isHideCloseButton?: boolean;
    isRowButtons?: boolean;
}