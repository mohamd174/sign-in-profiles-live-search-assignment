// Add these methods to src/core/users/users.controller.ts. Place @Get('me') BEFORE @Get(':id').
@Get('me') findMe(@CurrentUser() user: AuthenticatedUser) { return this.usersService.findOne(user.sub); }
@Patch('me') updateMe(@CurrentUser() user: AuthenticatedUser, @Body() dto: UpdateMeDto) { return this.usersService.updateMe(user.sub, dto); }
