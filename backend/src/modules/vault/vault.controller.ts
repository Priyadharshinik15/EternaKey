import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  UseGuards,
} from '@nestjs/common';

import { VaultService } from './vault.service';

import { CreateVaultDto } from './dto/create-vault.dto';

import { UpdateVaultDto } from './dto/update-vault.dto';

import { JwtAuthGuard } from '../auth/jwt-auth.guard';

import { CurrentUser } from '../auth/current-user.decorator';

@UseGuards(JwtAuthGuard)
@Controller('vaults')
export class VaultController {
  constructor(
    private readonly vaultService: VaultService,
  ) {}

  @Post()
  create(
    @Body() createVaultDto: CreateVaultDto,
    @CurrentUser() user: any,
  ) {
    return this.vaultService.create(
      createVaultDto,
      user.userId,
    );
  }

  @Get()
  findAll(
    @CurrentUser() user: any,
  ) {
    return this.vaultService.findAll(
      user.userId,
    );
  }

  @Get(':id')
  findOne(
    @Param('id') id: string,
    @CurrentUser() user: any,
  ) {
    return this.vaultService.findOne(
      id,
      user.userId,
    );
  }

  @Patch(':id')
  update(
    @Param('id') id: string,

    @Body()
    updateVaultDto: UpdateVaultDto,

    @CurrentUser() user: any,
  ) {
    return this.vaultService.update(
      id,
      updateVaultDto,
      user.userId,
    );
  }

  @Delete(':id')
  remove(
    @Param('id') id: string,
    @CurrentUser() user: any,
  ) {
    return this.vaultService.remove(
      id,
      user.userId,
    );
  }
}