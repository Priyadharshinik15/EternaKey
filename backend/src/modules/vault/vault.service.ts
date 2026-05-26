import {
  Injectable,
  NotFoundException,
} from '@nestjs/common';

import { InjectRepository } from '@nestjs/typeorm';

import { Repository } from 'typeorm';

import { Vault } from './vault.entity';

import { CreateVaultDto } from './dto/create-vault.dto';

import { UpdateVaultDto } from './dto/update-vault.dto';

@Injectable()
export class VaultService {
  constructor(
    @InjectRepository(Vault)
    private vaultRepository: Repository<Vault>,
  ) {}

  async create(
    createVaultDto: CreateVaultDto,
    userId: string,
  ) {
    const vault =
      this.vaultRepository.create({
        ...createVaultDto,
        userId,
      });

    return await this.vaultRepository.save(
      vault,
    );
  }

  async findAll(userId: string) {
    return await this.vaultRepository.find({
      where: { userId },
      order: {
        created_at: 'DESC',
      },
    });
  }

  async findOne(
    id: string,
    userId: string,
  ) {
    const vault =
      await this.vaultRepository.findOne({
        where: { id, userId },
      });

    if (!vault) {
      throw new NotFoundException(
        'Vault not found',
      );
    }

    return vault;
  }

  async update(
    id: string,
    updateVaultDto: UpdateVaultDto,
    userId: string,
  ) {
    const vault = await this.findOne(
      id,
      userId,
    );

    Object.assign(vault, updateVaultDto);

    return await this.vaultRepository.save(
      vault,
    );
  }

  async remove(
    id: string,
    userId: string,
  ) {
    const vault = await this.findOne(
      id,
      userId,
    );

    await this.vaultRepository.remove(vault);

    return {
      message:
        'Vault deleted successfully',
    };
  }
}