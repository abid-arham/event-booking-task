import { Body, Controller, Param, ParseIntPipe, Post } from '@nestjs/common';
import { BookRequestDto } from './book-request/book-request.dto';
import { EventsService } from './events.service';

@Controller('events')
export class EventsController {
  constructor(private readonly eventsService: EventsService) {}

  @Post(':id/book')
  async book(@Param('id', ParseIntPipe) eventId: number, @Body() payload: BookRequestDto) {
    return this.eventsService.book(eventId, payload);
  }
}
