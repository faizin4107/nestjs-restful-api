import { HttpException, Inject, Injectable } from '@nestjs/common';
import type { Contact, User } from 'generated/prisma/client';
import { WINSTON_MODULE_PROVIDER } from 'nest-winston';
import { PrismaService } from 'src/common/prisma.service';
import { ValidationService } from 'src/common/validation.service';
import {
  ContactEmailFilter,
  ContactNameFilter,
  ContactPhoneFilter,
  ContactResponse,
  CreateContactRequest,
  SearchContactRequest,
  UpdateContactRequest,
  //   CreateContactRequest2,
} from 'src/model/contact.model';
import { Logger } from 'winston';
import { ContactValidation } from './contact.validation';
import { WebResponse } from 'src/model/web.mode';

@Injectable()
export class ContactService {
  constructor(
    @Inject(WINSTON_MODULE_PROVIDER) private logger: Logger,
    private prismaService: PrismaService,
    private validationService: ValidationService,
  ) {}

  async create(
    user: User,
    request: CreateContactRequest,
  ): Promise<ContactResponse> {
    this.logger.debug(`ContactService.create ${JSON.stringify(request)}`);
    const createRequest: CreateContactRequest = this.validationService.validate(
      ContactValidation.CREATE,
      request,
    ) as CreateContactRequest;

    const contact = await this.prismaService.contact.create({
      data: {
        ...createRequest,
        ...{ username: user.username },
      },
    });

    return this.toContactResponse(contact);
  }

  toContactResponse(contact: Contact): ContactResponse {
    return {
      id: contact.id,
      first_name: contact.first_name,
      last_name: contact.last_name?.toString(),
      email: contact.email?.toString(),
      phone: contact.phone?.toString(),
    };
  }

  async checkContactMustExist(
    username: string,
    contactId: number,
  ): Promise<Contact> {
    const contact = await this.prismaService.contact.findFirst({
      where: {
        username: username,
        id: contactId,
      },
    });

    if (!contact) {
      throw new HttpException('Contact is not found', 404);
    }

    return contact;
  }

  async get(user: User, contactId: number): Promise<ContactResponse> {
    // const contact = await this.prismaService.contact.findFirst({
    //     where: {
    //         username: user.username,
    //         id: contactId
    //     }
    // });

    // if(!contact){
    //     throw new HttpException("Contact is not found", 404);
    // }
    const contact = await this.checkContactMustExist(user.username, contactId);

    return this.toContactResponse(contact);
  }

  async update(
    user: User,
    request: UpdateContactRequest,
  ): Promise<ContactResponse> {
    const updateRequest: UpdateContactRequest = this.validationService.validate(
      ContactValidation.UPDATE,
      request,
    ) as UpdateContactRequest;
    let contact = await this.checkContactMustExist(
      user.username,
      updateRequest.id,
    );

    contact = await this.prismaService.contact.update({
      where: {
        id: contact.id,
        username: contact.username,
      },
      data: updateRequest,
    });
    return this.toContactResponse(contact);
  }

  async remove(user: User, contactId: number): Promise<ContactResponse> {
    await this.checkContactMustExist(user.username, contactId);

    const contact = await this.prismaService.contact.delete({
      where: {
        id: contactId,
        username: user.username,
      },
    });

    return this.toContactResponse(contact);
  }

  async search(
    user: User,
    request: SearchContactRequest,
  ): Promise<WebResponse<ContactResponse[]>> {
    const searchRequest: SearchContactRequest = this.validationService.validate(
      ContactValidation.SEARCH,
      request,
    ) as SearchContactRequest;

    const filters = [];

    const contactNameFilter: ContactNameFilter = {
      OR: [
        { first_name: { contains: searchRequest.name } },
        { last_name: { contains: searchRequest.name } },
      ],
    };

    const contactEmailFilter: ContactEmailFilter = {
      OR: [{ email: { contains: searchRequest.email } }],
    };

    const contactPhoneFilter: ContactPhoneFilter = {
      OR: [{ phone: { contains: searchRequest.phone } }],
    };

    if (searchRequest.name) {
      filters.push(contactNameFilter as never);
    }

    if (searchRequest.email) {
      filters.push(contactEmailFilter as never);
    }

    if (searchRequest.phone) {
      filters.push(contactPhoneFilter as never);
    }

    if (searchRequest.page) {
    }

    if (searchRequest.size) {
    }

    const skip = (searchRequest.page - 1) * searchRequest.size;

    const contacts = await this.prismaService.contact.findMany({
      where: {
        username: user.username,
        // AND: {
        //     OR: [
        //         {
        //             first_name: {
        //                 contains: searchRequest.name
        //             }
        //         },
        //         {
        //             last_name: {
        //                 contains: searchRequest.name
        //             }
        //         }
        //     ]
        // }
        AND: filters,
      },
      take: searchRequest.size,
      skip: skip,
    });

    const total = await this.prismaService.contact.count({
      where: {
        username: user.username,
        AND: filters,
      },
    });

    return {
      data: contacts.map((contact) => this.toContactResponse(contact)),
      paging: {
        current_page: searchRequest.page,
        size: searchRequest.size,
        total_page: Math.ceil(total / searchRequest.size),
      },
    };
  }
}
