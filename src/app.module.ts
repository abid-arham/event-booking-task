import { Module } from '@nestjs/common';
import { BookingsController } from './bookings/bookings.controller';
import { DbModule } from './db/db.module';
import { EventsController } from './events/events.controller';
import { HealthController } from './health/health.controller';
import { TicketsModule } from './tickets/tickets.module';
import { BookingsService } from './bookings/bookings.service';
import { EventsService } from './events/events.service';

@Module({
  imports: [DbModule, TicketsModule],
  controllers: [HealthController, EventsController, BookingsController],
  providers: [BookingsService, EventsService],
})
export class AppModule {}
