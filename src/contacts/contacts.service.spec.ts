import { Test, TestingModule } from '@nestjs/testing';
import { ContactsService } from './contacts.service';
import { PrismaService } from '../../prisma/prisma.service';

describe('ContactsService', () => {
  let service: ContactsService;
  let prisma: {
    contact: {
      findMany: jest.Mock;
      findUnique: jest.Mock;
      create: jest.Mock;
      update: jest.Mock;
      delete: jest.Mock;
    };
  };

  beforeEach(async () => {
    jest.clearAllMocks()
    prisma = {
      contact: {
        findMany: jest.fn(),
        findUnique: jest.fn(),
        create: jest.fn(),
        update: jest.fn(),
        delete: jest.fn(),
      },
    };

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        ContactsService,
        { provide: PrismaService, useValue: prisma },
      ],
    }).compile();

    service = module.get<ContactsService>(ContactsService);
  });

  it('should return all contacts', async () => {
    const mockContacts = [
      { id: 1, name: 'Hafizh', phone: '12345', email: 'email@emai.com', created_at: expect.any(String), updated_at: expect.any(String) },
      { id: 2, name: 'Puput', phone: '67890', email: 'email@emai.com', created_at: expect.any(String), updated_at: expect.any(String) },
    ];

    prisma.contact.findMany.mockResolvedValue(mockContacts);

    const result = await service.getContacts();

    expect(result).toEqual(mockContacts);
    expect(prisma.contact.findMany).toHaveBeenCalled();
  });

  it('should return one contact by id', async () => {
    const mockContact = { id: 1, name: 'Hafizh', phone: '12345', email: 'email@emai.com', created_at: expect.any(String), updated_at: expect.any(String) }

    prisma.contact.findUnique.mockResolvedValue(mockContact)

    const result = await service.getDetailContact(1)

    expect(result).toEqual(mockContact)
    expect(prisma.contact.findUnique).toHaveBeenCalledWith({where: {id: 1}})
  })

  it('should return one contact by id', async () => {
    prisma.contact.findUnique.mockResolvedValue(null)

    const result = await service.getDetailContact(999)

    expect(result).toBeNull()
    expect(prisma.contact.findUnique).toHaveBeenCalledWith({where: {id: 999}})
  })

  it('should create new contact', async () => {
    const dto = {name: 'Hafizh', phone: '12345', email: 'email@emai.com', created_at: expect.any(String), updated_at: expect.any(String)}
    const createdContact = { id: 1, ...dto }

    prisma.contact.create.mockResolvedValue(createdContact)

    const result = await service.createContact(dto)

    expect(result).toEqual(createdContact)
    expect(prisma.contact.create).toHaveBeenCalledWith({data: dto})
  })

  it('should update contact', async () => {
    const dto = {name: "Puput"}
    const updatedContact = { id: 1, name: 'Puput', phone: '12345', email: 'email@emai.com', created_at: expect.any(String), updated_at: expect.any(String) }
    
    prisma.contact.update.mockResolvedValue(updatedContact)

    const result = await service.updateContact(1, dto)

    expect(result).toEqual(updatedContact)
    expect(prisma.contact.update).toHaveBeenCalledWith({where: {id: 1}, data: dto})
  })

  it('should delete contact', async () => {
    const deletedContact = { id: 1, name: 'Puput', phone: '12345', email: 'email@emai.com', created_at: expect.any(String), updated_at: expect.any(String) }
    
    prisma.contact.delete.mockResolvedValue(deletedContact)

    const result = await service.deleteContact(1)

    expect(result).toEqual(deletedContact)
    expect(prisma.contact.delete).toHaveBeenCalledWith({where: {id: 1}})
  })
});
