import { Injectable } from '@nestjs/common';
import { WalletsService } from 'src/wallets/wallets.service';
import { NotificationsService } from 'src/notifications/notifications.service';

@Injectable()
export class PaymentsService {
    
    constructor(
        private readonly walletService: WalletsService,
        private readonly notificationService: NotificationsService,
    ) {}

    processPayment(amount: number) {
        const walletResult = this.walletService.debit(amount);

        const notificationResult = this.notificationService.sendPaymentNotification();

        return {
            payment: 'Payment Successful',
            wallet: walletResult,
            notification: notificationResult,
        };
    }
}
