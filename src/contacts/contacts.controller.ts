import { Controller, Get, Post, Body, Patch, Param, Delete, Put, NotFoundException, ParseIntPipe, ValidationPipe } from '@nestjs/common';
import { ContactsService } from './contacts.service';
import { CreateContactDto } from './dto/create-contact.dto';
import { UpdateContactDto } from './dto/update-contact.dto';
import { ResponseMessage } from '../decorators/response-message.decorator';

@Controller('contacts')
export class ContactsController {
  constructor(private readonly contactsService: ContactsService) { }

  // GET /contacts --> []
  @Get()
  @ResponseMessage('Contact retrieved successfully')
  getContacts() {
    return this.contactsService.getContacts()
  }

  // GET /contacts/:id --> {}
  @Get(':id')
  @ResponseMessage('Contact retrieved successfully')
  getDetailContact(@Param('id', ParseIntPipe) id: number) {
    return this.contactsService.getDetailContact(id)

  }

  // POST /contacts
  @Post()
  @ResponseMessage('Created contact successfully')
  createContact(@Body(new ValidationPipe) createContactDto: CreateContactDto) {
    return this.contactsService.createContact(createContactDto)
  }

  // PUT /contacts/:id --> {}
  @Put(':id')
  @ResponseMessage('Updated contact successfully')
  updateContact(@Param('id') id: string, @Body() updateContactDto: UpdateContactDto) {
    return this.contactsService.updateContact(+id, updateContactDto)
  }

  // DELETE /contacts/:id
  @Delete(':id')
  @ResponseMessage('Contact successfully deleted')
  deleteContact(@Param('id') id: string) {
    return this.contactsService.deleteContact(+id)
  }
}
