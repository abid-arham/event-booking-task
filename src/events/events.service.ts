import { BadRequestException, ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { DbService } from '../db/db.service';
import { BookRequest } from './book-request/book-request.interface';
import { TicketsQueue } from '../tickets/tickets.queue';

@Injectable()
export class EventsService {

      constructor(private readonly db: DbService, private readonly tickets: TicketsQueue,) {}

      async book(eventId:number, payload:BookRequest){


    const name = typeof payload?.name === 'string' ? payload.name.trim() : '';
    const email = typeof payload?.email === 'string' ? payload.email.trim().toLowerCase() : '';
    if (!name || !email.includes('@')) {
      throw new BadRequestException('name and a valid email are required');
    }
    if (eventId < 1 || eventId > 2_147_483_647) throw new NotFoundException('Event not found');

    const booking = await this.db.transaction(async (client) => {
        
        const event = await client.query(
          'SELECT capacity FROM events WHERE id = $1 FOR UPDATE',
          [eventId],
        );
        if (!event.rows[0]) throw new NotFoundException('Event not found');

        const taken = await client.query(
          'SELECT COUNT(*)::int AS count FROM bookings WHERE event_id = $1',
          [eventId],
        );
        if (taken.rows[0].count >= event.rows[0].capacity) {
          throw new ConflictException('Event is full');
        }

        const inserted = await client.query(
          'INSERT INTO bookings (event_id, name, email) VALUES ($1, $2, $3) RETURNING id, status',
          [eventId, name, email],
        );
        return inserted.rows[0];
      })
      .catch((error) => {
        if (error.code === '23505') {
          throw new ConflictException('This email has already booked this event');
        }
        throw error;
      });

    await this.tickets.add('ticket', { bookingId: booking.id, name });
    return booking;
  
            

      }
}
