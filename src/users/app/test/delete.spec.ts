import { Role } from '@/users/domain/enum/user.enum';
import { DeleteUserService } from '../service/deleteUser.service';
import { InMemoryUserRepository } from './in-memory/in-memory-user-repository';
import { UserNotFound } from '../Error/user-not-found';

const deleteUserMock = vi.fn();

describe('delete user', () => {
  let userRepository: InMemoryUserRepository;
  let sut: DeleteUserService;

  beforeEach(() => {
    vi.clearAllMocks();

    deleteUserMock.mockResolvedValue(undefined);

    userRepository = new InMemoryUserRepository();
    sut = new DeleteUserService(userRepository, {
      deleteAuthUser: deleteUserMock,
    } as unknown as ConstructorParameters<typeof DeleteUserService>[1]);
  });

  it('should soft-delete an existing user and free the email', async () => {
    const user = await userRepository.createUser({
      name: 'John Doe',
      email: 'johndoe@gmail.com',
      authUserId: 'auth-user-1',
      role: Role.CLIENT,
    });

    await sut.delete(user.id, Role.CLIENT);

    expect(userRepository.items).toHaveLength(1);
    expect(userRepository.items[0].deletedAt).toBeInstanceOf(Date);
    expect(userRepository.items[0].email).not.toBe('johndoe@gmail.com');
    expect(await userRepository.findUserById(user.id)).toBeNull();
    expect(deleteUserMock).toHaveBeenCalledWith(user.authUserId);
  });

  it('should throw UserNotFound when user ID does not exist', async () => {
    await expect(sut.delete('non-existent-user-id', Role.CLIENT)).rejects.toBeInstanceOf(
      UserNotFound,
    );
  });

  it('should throw UserNotFound when expected role does not match', async () => {
    const user = await userRepository.createUser({
      name: 'John Doe',
      email: 'johndoe@gmail.com',
      authUserId: 'auth-user-1',
      role: Role.CLIENT,
    });

    await expect(sut.delete(user.id, Role.MANAGER)).rejects.toBeInstanceOf(UserNotFound);
    expect(deleteUserMock).not.toHaveBeenCalled();
    expect(await userRepository.findUserById(user.id)).not.toBeNull();
  });

  it('should rollback soft delete when auth provider fails', async () => {
    const user = await userRepository.createUser({
      name: 'John Doe',
      email: 'johndoe@gmail.com',
      authUserId: 'auth-user-1',
      role: Role.CLIENT,
    });

    deleteUserMock.mockRejectedValueOnce(new Error('Supabase failure'));

    await expect(sut.delete(user.id, Role.CLIENT)).rejects.toThrow('Supabase failure');

    const storedUser = await userRepository.findUserById(user.id);
    expect(storedUser).not.toBeNull();
    expect(storedUser?.email).toBe('johndoe@gmail.com');
    expect(storedUser?.deletedAt).toBeUndefined();
  });

  it('should not affect other users when deleting one', async () => {
    userRepository.items.push(
      {
        id: 'user-1',
        authUserId: 'auth-user-1',
        name: 'John Doe',
        email: 'johndoe@gmail.com',
        createdAt: new Date(),
        role: Role.CLIENT,
      },
      {
        id: 'user-2',
        authUserId: 'auth-user-2',
        name: 'Jane Doe',
        email: 'janedoe@gmail.com',
        createdAt: new Date(),
        role: Role.MANAGER,
      },
    );

    await sut.delete('user-1', Role.CLIENT);

    expect(await userRepository.findUserById('user-1')).toBeNull();
    expect(await userRepository.findUserById('user-2')).not.toBeNull();
    expect(userRepository.items[1].deletedAt).toBeUndefined();

    expect(deleteUserMock).toHaveBeenCalledOnce();
    expect(deleteUserMock).toHaveBeenCalledWith('auth-user-1');
  });
});
