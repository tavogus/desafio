import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreatePropertyDto } from './dto/create-property.dto';
import { UpdatePropertyDto } from './dto/update-property.dto';
import { Property } from './entities/property.entity';

@Injectable()
export class PropertiesService {
    constructor(
        @InjectRepository(Property)
        private propertiesRepository: Repository<Property>,
    ) { }

    create(createPropertyDto: CreatePropertyDto) {
        const property = this.propertiesRepository.create(createPropertyDto);
        return this.propertiesRepository.save(property);
    }

    findAll() {
        return this.propertiesRepository.find({ relations: ['lead'] });
    }

    async findOne(id: string) {
        const property = await this.propertiesRepository.findOne({
            where: { id },
            relations: ['lead'],
        });
        if (!property) {
            throw new NotFoundException(`Property with ID ${id} not found`);
        }
        return property;
    }

    async update(id: string, updatePropertyDto: UpdatePropertyDto) {
        const property = await this.findOne(id);
        this.propertiesRepository.merge(property, updatePropertyDto);
        return this.propertiesRepository.save(property);
    }

    async remove(id: string) {
        const property = await this.findOne(id);
        return this.propertiesRepository.remove(property);
    }
}
