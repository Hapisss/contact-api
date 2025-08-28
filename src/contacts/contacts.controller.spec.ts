import { Test, TestingModule } from '@nestjs/testing';
import { ContactsController } from './contacts.controller';
import { ContactsService } from './contacts.service';
import { CreateContactDto } from './dto/create-contact.dto';
import { UpdateContactDto } from './dto/update-contact.dto';

describe('ContactsController', () => {
  let controller: ContactsController;
  let service: ContactsService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [ContactsController],
      providers: [
        {
          provide: ContactsService,
          useValue: {
            getContacts: jest.fn(),
            getDetailContact: jest.fn(),
            createContact: jest.fn(),
            updateContact: jest.fn(),
            deleteContact: jest.fn(),
          },
        },
      ],
    }).compile();

    controller = module.get<ContactsController>(ContactsController);
    service = module.get<ContactsService>(ContactsService);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  it('should return all contacts', async () => {
    const mockContacts = [{ id: 1, name: 'Hafizh', phone: '12345', email: 'email@emai.com', created_at: expect.any(String), updated_at: expect.any(String) }];
    jest.spyOn(service, 'getContacts').mockResolvedValue(mockContacts);

    const result = await controller.getContacts();

    expect(service.getContacts).toHaveBeenCalled();
    expect(result).toEqual(mockContacts);
  });

  it('should return one contact by id', async () => {
    const mockContact = { id: 1, name: 'Hafizh', phone: '12345', email: 'email@emai.com', created_at: expect.any(String), updated_at: expect.any(String) };
    jest.spyOn(service, 'getDetailContact').mockResolvedValue(mockContact);

    const result = await controller.getDetailContact(1);

    expect(service.getDetailContact).toHaveBeenCalledWith(1);
    expect(result).toEqual(mockContact);
  });

  it('should create a new contact', async () => {
    const dto: CreateContactDto = { name: 'Hafizh', phone: '12345', email: 'email@emai.com' };
    const mockContact = { id: 1, ...dto, created_at: expect.any(String), updated_at: expect.any(String) };
    jest.spyOn(service, 'createContact').mockResolvedValue(mockContact);

    const result = await controller.createContact(dto);

    expect(service.createContact).toHaveBeenCalledWith(dto);
    expect(result).toEqual(mockContact);
  });

  it('should update a contact', async () => {
    const dto: UpdateContactDto = { name: 'Updated Name' };
    const mockContact = { id: 1, name: 'Updated Name', phone: '12345', email: 'email@email.com', created_at: expect.any(String), updated_at: expect.any(String) };
    jest.spyOn(service, 'updateContact').mockResolvedValue(mockContact);

    const result = await controller.updateContact('1', dto);

    expect(service.updateContact).toHaveBeenCalledWith(1, dto);
    expect(result).toEqual(mockContact);
  });

  it('should delete a contact', async () => {
    const mockResult = { id: 1, name: 'Updated Name', phone: '12345', email: 'email@email.com', created_at: expect.any(String), updated_at: expect.any(String) };
    jest.spyOn(service, 'deleteContact').mockResolvedValue(mockResult);

    const result = await controller.deleteContact('1');

    expect(service.deleteContact).toHaveBeenCalledWith(1);
    expect(result).toEqual(mockResult);
  });
});
