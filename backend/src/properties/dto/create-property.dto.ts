import { IsNotEmpty, IsNumber, IsOptional, IsString, IsUUID } from 'class-validator';

export class CreatePropertyDto {
    @IsString()
    @IsNotEmpty()
    name: string;

    @IsString()
    @IsNotEmpty()
    culture: string;

    @IsString()
    @IsNotEmpty()
    city: string;

    @IsNumber()
    @IsNotEmpty()
    area: number;

    @IsString()
    @IsOptional()
    geometry?: string;

    @IsUUID()
    @IsNotEmpty()
    leadId: string;
}
