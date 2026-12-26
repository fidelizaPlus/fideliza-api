/* eslint-disable @typescript-eslint/require-await */
import { UserNotFound } from '@/users/app/Error/user-not-found';
import { User } from '@/users/domain/entity/user.entity';
import { CreateUserData, IUserRepository } from '@/users/domain/interface/user.interface';
import { randomUUID } from 'crypto';

export class InMemoryUserRepository implements IUserRepository {
  public items: User[] = [];

  async findUserById(id: string) {
    const user = this.items.find((item) => item.id === id && !item.deletedAt);

    return user ?? null;
  }

  async findUserByAuthUserId(authUserId: string) {
    const user = this.items.find((item) => item.authUserId === authUserId && !item.deletedAt);

    return user ?? null;
  }

  async findUserByName(name: string) {
    const user = this.items.find((item) => item.name === name && !item.deletedAt);

    return user ?? null;
  }

  async findUserByEmail(email: string) {
    const user = this.items.find((item) => item.email === email && !item.deletedAt);

    return user ?? null;
  }

  async softDeleteUser(id: string, beforeCommit?: () => Promise<void>) {
    const index = this.items.findIndex((item) => item.id === id && !item.deletedAt);

    if (index === -1) throw new UserNotFound();

    const previousUser = this.items[index];

    this.items[index] = {
      ...previousUser,
      email: `deleted_${previousUser.id}_${previousUser.email}`,
      deletedAt: new Date(),
    };

    if (beforeCommit) {
      try {
        await beforeCommit();
      } catch (error) {
        this.items[index] = previousUser;
        throw error;
      }
    }
  }

  async updateUser(user: User) {
    const index = this.items.findIndex((item) => item.id === user.id && !item.deletedAt);

    if (index === -1) throw new UserNotFound();

    this.items[index] = user;

    return user;
  }

  async createUser(data: CreateUserData): Promise<User> {
    const user: User = {
      id: randomUUID(),
      ...data,
      createdAt: new Date(),
    };

    this.items.push(user);

    return user;
  }
}
