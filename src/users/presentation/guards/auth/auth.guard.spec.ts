import { InMemoryAuthProvider } from '@/users/app/test/in-memory/in-memory-auth-provider';
import { InMemoryUserRepository } from '@/users/app/test/in-memory/in-memory-user-repository';
import { AuthGuard } from './auth.guard';

describe('AuthGuard', () => {
  it('should be defined', () => {
    const authProvider = new InMemoryAuthProvider();
    const userRepository = new InMemoryUserRepository();

    expect(new AuthGuard(authProvider, userRepository)).toBeDefined();
  });
});
