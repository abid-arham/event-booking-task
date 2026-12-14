import {
  BadRequestException,
  Body,
  ConflictException,
  Controller,
  NotFoundException,
  Param,
  ParseIntPipe,
  Post,
} from '@nestjs/common';
import { DbService } from '../db/db.service';
import { TicketsQueue } from '../tickets/tickets.queue';
import { BookRequest } from './book-request/book-request.interface';
import { EventsService } from './events.service';



@Controller('events')
export class EventsController {
  constructor(
    private readonly db: DbService,
    private readonly tickets: TicketsQueue,
    private readonly eventsService: EventsService
  ) {}

  @Post(':id/book')
  async book(@Param('id', ParseIntPipe) eventId: number, @Body() payload: BookRequest) {
    return this.eventsService.book(eventId,payload)
  }
}
