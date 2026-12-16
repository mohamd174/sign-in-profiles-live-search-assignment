// Add this method inside UsersService in src/core/users/users.service.ts.
async updateMe(id: string, dto: UpdateMeDto): Promise<UserDocument> {
  const update: Record<string, unknown> = {};
  if (dto.name !== undefined) update.name = dto.name;
  if (dto.profile !== undefined) update.profile = dto.profile;
  if (dto.skills !== undefined) update.skills = dto.skills;
  const user = await this.userModel.findByIdAndUpdate(id, { $set: update }, { new: true, runValidators: true })
    .select('-passwordHash -refreshTokenHash').exec();
  if (!user) throw new NotFoundException(`User ${id} was not found`);
  return user;
}
// Also import UpdateMeDto from './dto/update-me.dto'.
