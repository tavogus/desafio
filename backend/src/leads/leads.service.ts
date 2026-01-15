import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateLeadDto } from './dto/create-lead.dto';
import { UpdateLeadDto } from './dto/update-lead.dto';
import { Lead } from './entities/lead.entity';

@Injectable()
export class LeadsService {
  constructor(
    @InjectRepository(Lead)
    private leadsRepository: Repository<Lead>,
  ) { }

  create(createLeadDto: CreateLeadDto) {
    const lead = this.leadsRepository.create(createLeadDto);
    return this.leadsRepository.save(lead);
  }

  findAll() {
    return this.leadsRepository.find({ order: { createdAt: 'DESC' } });
  }

  async findOne(id: string) {
    const lead = await this.leadsRepository.findOne({ where: { id } });
    if (!lead) {
      throw new NotFoundException(`Lead with ID ${id} not found`);
    }
    return lead;
  }

  async update(id: string, updateLeadDto: UpdateLeadDto) {
    const lead = await this.findOne(id);
    this.leadsRepository.merge(lead, updateLeadDto);
    return this.leadsRepository.save(lead);
  }

  async remove(id: string) {
    const lead = await this.findOne(id);
    return this.leadsRepository.remove(lead);
  }
}
