import { SetMetadata } from '@nestjs/common';
import { Role } from '@/users/domain/enum/user.enum';

export const ROLES_KEY = 'roles';
export const Roles = (...roles: Role[]) => SetMetadata(ROLES_KEY, roles);
