import { Module } from '@nestjs/common';
import { PaymentsService } from './payments.service';
import { PaymentsController } from './payments.controller';

import { WalletsModule } from 'src/wallets/wallets.module';
import { NotificationsModule } from 'src/notifications/notifications.module';

@Module({
  imports: [
    WalletsModule,
    NotificationsModule,
  ],
  
  providers: [PaymentsService],
  controllers: [PaymentsController]
})
export class PaymentsModule {}
