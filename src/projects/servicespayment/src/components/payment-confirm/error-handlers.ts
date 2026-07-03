import { ALERT_MESSAGE } from '../../constant/http-status-message';

export const ERROR_HANDLERS = (me: any, response: any, isFrequentOperation?: boolean): Record<string, () => void> => ({
  '0': () => {
    const datos = response.datos;
    if (datos != null) {
      if (isFrequentOperation) {
        me.handleSuccessPayment(response);
      } else {
        setTimeout(() => me.handleSuccessPayment(response), 1500);
      }
    } else {
      me.handleErrorDialog();
    }
  },
  TIN0039: () => me.handleTransactionLimit(),
  EEG01: () => me.notificationService.showXhrErrorMessageTransfer(ALERT_MESSAGE.messageEEG01.message, ALERT_MESSAGE.messageEEG01.title),
  EEG03: () => me.notificationService.showXhrErrorMessageTransfer(ALERT_MESSAGE.messageEEG03.message, ALERT_MESSAGE.messageEEG03.title),
  ESM01: () => me.notificationService.showXhrErrorMessageTransfer(ALERT_MESSAGE.messageESM01.message, ALERT_MESSAGE.messageESM01.title),
  ESM02: () => me.notificationService.showXhrErrorMessageTransfer(ALERT_MESSAGE.messageESM02.message, ALERT_MESSAGE.messageESM02.title),
  ESM03: () => me.notificationService.showXhrErrorMessageTransfer(ALERT_MESSAGE.messageESM03.message, ALERT_MESSAGE.messageESM03.title),
  ESM04: () => me.notificationService.showXhrErrorMessageTransfer(ALERT_MESSAGE.messageESM04.message, ALERT_MESSAGE.messageESM04.title),
  ESM05: () => me.notificationService.showXhrErrorMessageTransfer(ALERT_MESSAGE.messageESM05.message, ALERT_MESSAGE.messageESM05.title),
  ESM06: () => me.notificationService.showXhrErrorMessageTransfer(ALERT_MESSAGE.messageESM06.message, ALERT_MESSAGE.messageESM06.title),
  ESM07: () => me.notificationService.showXhrErrorMessageTransfer(ALERT_MESSAGE.messageESM07.message, ALERT_MESSAGE.messageESM07.title),
  ESM08: () => me.notificationService.showXhrErrorMessageTransfer(ALERT_MESSAGE.messageESM08.message, ALERT_MESSAGE.messageESM08.title),
  ESM09: () => me.notificationService.showXhrErrorMessageTransfer(ALERT_MESSAGE.messageESM09.message, ALERT_MESSAGE.messageESM09.title),
  ESM10: () => me.notificationService.showXhrErrorMessageTransfer(ALERT_MESSAGE.messageESM10.message, ALERT_MESSAGE.messageESM10.title),
  ESM11: () => me.notificationService.showXhrErrorMessageTransfer(ALERT_MESSAGE.messageESM11.message, ALERT_MESSAGE.messageESM11.title),
  ESM12: () => me.notificationService.showXhrErrorMessageTransfer(ALERT_MESSAGE.messageESM12.message, ALERT_MESSAGE.messageESM12.title),
  ESM13: () => me.notificationService.showXhrErrorMessageTransfer(ALERT_MESSAGE.messageESM13.message, ALERT_MESSAGE.messageESM13.title),
  ESM14: () => me.notificationService.showXhrErrorMessageTransfer(ALERT_MESSAGE.messageESM14.message, ALERT_MESSAGE.messageESM14.title),
  ESM15: () => me.notificationService.showXhrErrorMessageTransfer(ALERT_MESSAGE.messageESM15.message, ALERT_MESSAGE.messageESM15.title),
  ESM16: () => me.notificationService.showXhrErrorMessageTransfer(ALERT_MESSAGE.messageESM16.message, ALERT_MESSAGE.messageESM16.title),
  ESM17: () => me.notificationService.showXhrErrorMessageTransfer(ALERT_MESSAGE.messageESM17.message, ALERT_MESSAGE.messageESM17.title),
  ESM18: () => me.notificationService.showXhrErrorMessageTransfer(ALERT_MESSAGE.messageESM18.message, ALERT_MESSAGE.messageESM18.title),
  ESM19: () => me.notificationService.showXhrErrorMessageTransfer(ALERT_MESSAGE.messageESM19.message, ALERT_MESSAGE.messageESM19.title),
  ESM20: () => me.notificationService.showXhrErrorMessageTransfer(ALERT_MESSAGE.messageESM20.message, ALERT_MESSAGE.messageESM20.title),
  ESM21: () => me.notificationService.showXhrErrorMessageTransfer(ALERT_MESSAGE.messageESM21.message, ALERT_MESSAGE.messageESM21.title),
  ESM22: () => me.notificationService.showXhrErrorMessageTransfer(ALERT_MESSAGE.messageESM22.message, ALERT_MESSAGE.messageESM22.title),
  ESM23: () => me.notificationService.showXhrErrorMessageTransfer(ALERT_MESSAGE.messageESM23.message, ALERT_MESSAGE.messageESM23.title),
  ESM24: () => me.notificationService.showXhrErrorMessageTransfer(ALERT_MESSAGE.messageESM24.message, ALERT_MESSAGE.messageESM24.title),
  ESM25: () => me.notificationService.showXhrErrorMessageTransfer(ALERT_MESSAGE.messageESM25.message, ALERT_MESSAGE.messageESM25.title),
  ESM26: () => me.notificationService.showXhrErrorMessageTransfer(ALERT_MESSAGE.messageESM26.message, ALERT_MESSAGE.messageESM26.title),
  ESM27: () => me.notificationService.showXhrErrorMessageTransfer(ALERT_MESSAGE.messageESM27.message, ALERT_MESSAGE.messageESM27.title),
  ESM28: () => me.notificationService.showXhrErrorMessageTransfer(ALERT_MESSAGE.messageESM28.message, ALERT_MESSAGE.messageESM28.title),
  ESM29: () => me.notificationService.showXhrErrorMessageTransfer(ALERT_MESSAGE.messageESM29.message, ALERT_MESSAGE.messageESM29.title),
  ESM30: () => me.notificationService.showXhrErrorMessageTransfer(ALERT_MESSAGE.messageESM30.message, ALERT_MESSAGE.messageESM30.title),
  ESM31: () => me.notificationService.showXhrErrorMessageTransfer(ALERT_MESSAGE.messageESM31.message, ALERT_MESSAGE.messageESM31.title),
  ESM32: () => me.notificationService.showXhrErrorMessageTransfer(ALERT_MESSAGE.messageESM32.message, ALERT_MESSAGE.messageESM32.title),
  ESM33: () => me.notificationService.showXhrErrorMessageTransfer(ALERT_MESSAGE.messageESM33.message, ALERT_MESSAGE.messageESM33.title),
  ESM34: () => me.notificationService.showXhrErrorMessageTransfer(ALERT_MESSAGE.messageESM34.message, ALERT_MESSAGE.messageESM34.title),
  ESM35: () => me.notificationService.showXhrErrorMessageTransfer(ALERT_MESSAGE.messageESM35.message, ALERT_MESSAGE.messageESM35.title),
  ESM36: () => me.notificationService.showXhrErrorMessageTransfer(ALERT_MESSAGE.messageESM36.message, ALERT_MESSAGE.messageESM36.title),
  ESM38: () => me.notificationService.showXhrErrorMessageTransfer(ALERT_MESSAGE.messageESM38.message, ALERT_MESSAGE.messageESM38.title),
  ESM39: () => me.notificationService.showXhrErrorMessageTransfer(ALERT_MESSAGE.messageESM39.message, ALERT_MESSAGE.messageESM39.title),
  ESM40: () => me.notificationService.showXhrErrorMessageTransfer(ALERT_MESSAGE.messageESM40.message, ALERT_MESSAGE.messageESM40.title),
  ESM41: () => me.notificationService.showXhrErrorMessageTransfer(ALERT_MESSAGE.messageESM41.message, ALERT_MESSAGE.messageESM41.title),
  ESM42: () => me.notificationService.showXhrErrorMessageTransfer(ALERT_MESSAGE.messageESM42.message, ALERT_MESSAGE.messageESM42.title),
  ESM43: () => me.notificationService.showXhrErrorMessageTransfer(ALERT_MESSAGE.messageESM43.message, ALERT_MESSAGE.messageESM43.title),
  ESM44: () => me.notificationService.showXhrErrorMessageTransfer(ALERT_MESSAGE.messageESM44.message, ALERT_MESSAGE.messageESM44.title),
  ESM45: () => me.notificationService.showXhrErrorMessageTransfer(ALERT_MESSAGE.messageESM45.message, ALERT_MESSAGE.messageESM45.title),
  ESM46: () => me.notificationService.showXhrErrorMessageTransfer(ALERT_MESSAGE.messageESM46.message, ALERT_MESSAGE.messageESM46.title),
  ESM47: () => me.notificationService.showXhrErrorMessageTransfer(ALERT_MESSAGE.messageESM47.message, ALERT_MESSAGE.messageESM47.title),
  ESM48: () => me.notificationService.showXhrErrorMessageTransfer(ALERT_MESSAGE.messageESM48.message, ALERT_MESSAGE.messageESM48.title),
  ESM49: () => me.notificationService.showXhrErrorMessageTransfer(ALERT_MESSAGE.messageESM49.message, ALERT_MESSAGE.messageESM49.title),
  ESM50: () => me.notificationService.showXhrErrorMessageTransfer(ALERT_MESSAGE.messageESM50.message, ALERT_MESSAGE.messageESM50.title),
  ESM51: () => me.notificationService.showXhrErrorMessageTransfer(ALERT_MESSAGE.messageESM51.message, ALERT_MESSAGE.messageESM51.title),
  ESM52: () => me.notificationService.showXhrErrorMessageTransfer(ALERT_MESSAGE.messageESM52.message, ALERT_MESSAGE.messageESM52.title),
  ESM53: () => me.notificationService.showXhrErrorMessageTransfer(ALERT_MESSAGE.messageESM53.message, ALERT_MESSAGE.messageESM53.title),
  PAYMENT024: () => me.notificationService.showXhrErrorMessageTransfer(ALERT_MESSAGE.messagePAYMENT024.message, ALERT_MESSAGE.messagePAYMENT024.title),
});
