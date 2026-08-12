import { Injectable } from '@nestjs/common';

@Injectable()
export class NotificationsService {

    sendPaymentNotification() {
        return `Customer notification sent`;
    }
}
