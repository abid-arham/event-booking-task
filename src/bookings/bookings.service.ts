import { Injectable, NotFoundException } from '@nestjs/common';
import { DbService } from '../db/db.service';

@Injectable()
export class BookingsService {
  constructor(private readonly db: DbService) {}

  async findOne(bookingId: number) {
    
    const [booking] = bookingId > 0 && bookingId <= 2_147_483_647
      ? await this.db.query(
          'SELECT id, name, status, ticket_code FROM bookings WHERE id = $1',
          [bookingId],
        )
      : [];
    if (!booking) throw new NotFoundException('Booking not found');
    return booking;
  }
}
