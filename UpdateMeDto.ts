import { IsArray, IsOptional, IsString, MaxLength } from 'class-validator';
export class UpdateMeDto {
 @IsOptional() @IsString() @MaxLength(120) name?: string;
 @IsOptional() profile?: { bio?: string; location?: string };
 @IsOptional() @IsArray() @IsString({each:true}) skills?: string[];
}
