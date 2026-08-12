import { Injectable } from '@nestjs/common';

@Injectable()
export class WalletsService {

    debit(amount: number) {
        return `Wallet debited with ₦${amount}`; 
    }
}
