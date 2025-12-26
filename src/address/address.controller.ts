import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  Inject,
  Param,
  ParseIntPipe,
  Post,
  Put,
} from '@nestjs/common';
import { WINSTON_MODULE_PROVIDER } from 'nest-winston';
import {
  AddressResponse,
  CreateAddressRequest,
  GetAddressRequest,
  RemoveAddressRequest,
  UpdateAddressRequest,
} from 'src/model/address.model';
import { WebResponse } from 'src/model/web.mode';
import { Logger } from 'winston';
import { AddressService } from './address.service';
import type { User } from 'generated/prisma/client';
import { Auth } from 'src/common/auth.decorator';

@Controller('/api/contacts/:contactId/addresses')
export class AddressController {
  constructor(
    @Inject(WINSTON_MODULE_PROVIDER) private logger: Logger,
    private addressService: AddressService,
  ) {}

  @Post()
  @HttpCode(200)
  async create(
    @Auth() user: User,
    @Param('contactId', ParseIntPipe) contactId: number,
    @Body() request: CreateAddressRequest,
  ): Promise<WebResponse<AddressResponse>> {
    this.logger.debug(`AddressController.create ${JSON.stringify(request)}`);
    request.contact_id = contactId;
    const result = await this.addressService.create(user, request);

    return {
      data: result,
    };
  }

  @Get('/:addressId')
  @HttpCode(200)
  async get(
    @Auth() user: User,
    @Param('contactId', ParseIntPipe) contactId: number,
    @Param('addressId', ParseIntPipe) addressId: number,
  ): Promise<WebResponse<AddressResponse>> {
    this.logger.debug(
      `AddressController.get ${JSON.stringify(contactId)} ${JSON.stringify(addressId)}`,
    );
    const request: GetAddressRequest = {
      address_id: addressId,
      contact_id: contactId,
    };
    const result = await this.addressService.get(user, request);
    return {
      data: result,
    };
  }

  @Put('/:addressId')
  @HttpCode(200)
  async update(
    @Auth() user: User,
    @Param('contactId', ParseIntPipe) contactId: number,
    @Param('addressId', ParseIntPipe) addressId: number,
    @Body() request: UpdateAddressRequest,
  ): Promise<WebResponse<AddressResponse>> {
    this.logger.debug(`AddressController.update ${JSON.stringify(request)}`);
    request.contact_id = contactId;
    request.id = addressId;
    const result = await this.addressService.update(user, request);

    return {
      data: result,
    };
  }

  @Delete('/:addressId')
  @HttpCode(200)
  async remove(
    @Auth() user: User,
    @Param('contactId', ParseIntPipe) contactId: number,
    @Param('addressId', ParseIntPipe) addressId: number,
  ): Promise<WebResponse<boolean>> {
    this.logger.debug(
      `AddressController.remove ${JSON.stringify(contactId)} ${JSON.stringify(addressId)}`,
    );
    const request: RemoveAddressRequest = {
      address_id: addressId,
      contact_id: contactId,
    };
    await this.addressService.remove(user, request);

    return {
      data: true,
    };
  }

  @Get()
  @HttpCode(200)
  async list(
    @Auth() user: User,
    @Param('contactId', ParseIntPipe) contactId: number,
  ): Promise<WebResponse<AddressResponse[]>> {
    this.logger.debug(`AddressController.list ${JSON.stringify(contactId)}`);
    const result = await this.addressService.list(user, contactId);
    return {
      data: result,
    };
  }
}
