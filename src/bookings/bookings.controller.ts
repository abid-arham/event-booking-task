import { Controller, Get, Param, ParseIntPipe } from '@nestjs/common';
import { BookingsService } from './bookings.service';

@Controller('bookings')
export class BookingsController {
  constructor(private readonly bookings: BookingsService) {}

  
  @Get(':id')
  findOne(@Param('id', ParseIntPipe) bookingId: number) {
    return this.bookings.findOne(bookingId);
  }
}
