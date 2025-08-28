import { Injectable } from '@nestjs/common';
import { CreateContactDto } from './dto/create-contact.dto';
import { UpdateContactDto } from './dto/update-contact.dto';
import { PrismaService } from '../../prisma/prisma.service';
import moment from 'moment-timezone';

@Injectable()
export class ContactsService {
  constructor(private prisma: PrismaService) { }

  // Get All Contacts
  async getContacts() {
    const contacts = await this.prisma.contact.findMany()

    return contacts.map((contact) => ({
      ...contact,
      created_at: moment(contact.created_at).tz('Asia/Jakarta').format(),
      updated_at: moment(contact.updated_at).tz('Asia/Jakarta').format()
    }))
  }

  // Get One Contact
  async getDetailContact(id: number) {
    const contact = await this.prisma.contact.findUnique({ where: { id } })

    if (contact) {
      return {
        ...contact,
        created_at: moment(contact?.created_at).tz('Asia/Jakarta').format(),
        updated_at: moment(contact?.updated_at).tz('Asia/Jakarta').format()
      }
    } else {
      return contact
    }
  }

  // Create New Contact
  async createContact(createContactDto: CreateContactDto) {
    const newContact = await this.prisma.contact.create({ data: createContactDto })

    return {
      ...newContact,
      created_at: moment(newContact?.created_at).tz('Asia/Jakarta').format(),
      updated_at: moment(newContact?.updated_at).tz('Asia/Jakarta').format()
    }
  }

  // Update Contact
  async updateContact(id: number, updateContactDto: UpdateContactDto) {
    const updatedContact = await this.prisma.contact.update({
      where: { id },
      data: updateContactDto
    })

    return {
      ...updatedContact,
      created_at: moment(updatedContact?.created_at).tz('Asia/Jakarta').format(),
      updated_at: moment(updatedContact?.updated_at).tz('Asia/Jakarta').format()
    }
  }

  // Delete Contact
  async deleteContact(id: number) {
    const deletedContact = await this.prisma.contact.delete({ where: { id } })

    return {
      ...deletedContact,
      created_at: moment(deletedContact?.created_at).tz('Asia/Jakarta').format(),
      updated_at: moment(deletedContact?.updated_at).tz('Asia/Jakarta').format()
    }
  }

}
