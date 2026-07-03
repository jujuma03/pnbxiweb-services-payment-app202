export class ScheduleUtil {

    static isServicePaymentAvailable(): boolean {
        const now = new Date(
            new Date().toLocaleString('en-US', {
                timeZone: 'America/Lima'
            })
        );

        const totalMinutes = now.getHours() * 60 + now.getMinutes();

        const start = 5 * 60;         // 05:00
        const end = 22 * 60 + 30;    // 22:30

        return totalMinutes >= start && totalMinutes <= end;
    }

}