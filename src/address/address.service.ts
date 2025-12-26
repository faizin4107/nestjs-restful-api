import { HttpException, Inject, Injectable } from '@nestjs/common';
import { Address, User } from 'generated/prisma/client';
import { WINSTON_MODULE_PROVIDER } from 'nest-winston';
import { PrismaService } from 'src/common/prisma.service';
import { ValidationService } from 'src/common/validation.service';
import {
  AddressResponse,
  CreateAddressRequest,
  GetAddressRequest,
  RemoveAddressRequest,
  UpdateAddressRequest,
} from 'src/model/address.model';
import { Logger } from 'winston';
import { AddressValidation } from './address.validation';
import { ContactService } from 'src/contact/contact.service';

@Injectable()
export class AddressService {
  constructor(
    @Inject(WINSTON_MODULE_PROVIDER) private logger: Logger,
    private prismaService: PrismaService,
    private validationService: ValidationService,
    private contactService: ContactService,
  ) {}

  async create(
    user: User,
    request: CreateAddressRequest,
  ): Promise<AddressResponse> {
    this.logger.debug(`AddressService.create ${JSON.stringify(request)}`);
    const createRequest: CreateAddressRequest = this.validationService.validate(
      AddressValidation.CREATE,
      request,
    ) as CreateAddressRequest;

    await this.contactService.checkContactMustExist(
      user.username,
      createRequest.contact_id,
    );

    const address = await this.prismaService.address.create({
      data: createRequest,
    });

    return {
      id: address.contact_id,
      street: address.street?.toString(),
      city: address.city?.toString(),
      province: address.province?.toString(),
      country: address.country,
      postal_code: address.postal_code,
    };
  }

  toAddressResponse(address: Address): AddressResponse {
    return {
      id: address.id,
      street: address.street?.toString(),
      city: address.city?.toString(),
      province: address.province?.toString(),
      country: address.country,
      postal_code: address.postal_code,
    };
  }

  async checkAddressMustExist(
    contactId: number,
    addressId: number,
  ): Promise<Address> {
    const address = await this.prismaService.address.findFirst({
      where: {
        id: addressId,
        contact_id: contactId,
      },
    });

    if (!address) {
      throw new HttpException('Address is not Found', 404);
    }
    return address;
  }

  async get(user: User, request: GetAddressRequest): Promise<AddressResponse> {
    const getRequest: GetAddressRequest = this.validationService.validate(
      AddressValidation.GET,
      request,
    ) as GetAddressRequest;

    await this.contactService.checkContactMustExist(
      user.username,
      getRequest.contact_id,
    );
    const address = await this.checkAddressMustExist(
      getRequest.contact_id,
      getRequest.address_id,
    );

    return this.toAddressResponse(address);
  }

  async update(
    user: User,
    request: UpdateAddressRequest,
  ): Promise<AddressResponse> {
    const updateRequest: UpdateAddressRequest = this.validationService.validate(
      AddressValidation.UPDATE,
      request,
    ) as UpdateAddressRequest;

    await this.contactService.checkContactMustExist(
      user.username,
      updateRequest.contact_id,
    );
    let address = await this.checkAddressMustExist(
      updateRequest.contact_id,
      updateRequest.id,
    );

    address = await this.prismaService.address.update({
      where: {
        id: address.id,
        contact_id: address.contact_id,
      },
      data: updateRequest,
    });

    return this.toAddressResponse(address);
  }

  async remove(
    user: User,
    request: RemoveAddressRequest,
  ): Promise<AddressResponse> {
    const removeRequest: RemoveAddressRequest = this.validationService.validate(
      AddressValidation.REMOVE,
      request,
    ) as RemoveAddressRequest;

    await this.contactService.checkContactMustExist(
      user.username,
      removeRequest.contact_id,
    );

    await this.checkAddressMustExist(
      removeRequest.contact_id,
      removeRequest.address_id,
    );

    const address = await this.prismaService.address.delete({
      where: {
        id: removeRequest.address_id,
        contact_id: removeRequest.contact_id,
      },
    });

    return this.toAddressResponse(address);
  }

  async list(user: User, contactId: number): Promise<AddressResponse[]> {
    await this.contactService.checkContactMustExist(user.username, contactId);

    const adresses = await this.prismaService.address.findMany({
      where: {
        contact_id: contactId,
      },
    });

    return adresses.map((address) => this.toAddressResponse(address));
  }
}
