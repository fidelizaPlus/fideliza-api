import type {
  CreateAuthUserInput,
  IAuthProvider,
  SignInInput,
} from '@/users/domain/interface/authProvider';
import {
  BadRequestException,
  ConflictException,
  Injectable,
  InternalServerErrorException,
  UnauthorizedException,
} from '@nestjs/common';
import { createSupabaseClient, createSupabaseAdminClient } from './createClient';
import { RefreshTokenError } from '@/users/app/Error/error-refreshToken';
import { AuthError, type SupabaseClient } from '@supabase/supabase-js';
import { ConfigService } from '@nestjs/config';
import type { Env } from '@/env/envSchema';

/** Implementa as operações de autenticação usando o Supabase. */
@Injectable()
export class SupabaseAuthProvider implements IAuthProvider {
  private readonly supabase: SupabaseClient;
  private readonly supabaseAdmin: SupabaseClient;

  constructor(private readonly configService: ConfigService<Env, true>) {
    const supabaseUrl = this.configService.get('SUPABASE_URL', { infer: true });
    const supabaseKey = this.configService.get('SUPABASE_KEY', { infer: true });
    const supabaseServiceRole = this.configService.get('SUPABASE_SERVICE_ROLE', { infer: true });

    this.supabase = createSupabaseClient(supabaseUrl, supabaseKey);
    this.supabaseAdmin = createSupabaseAdminClient(supabaseUrl, supabaseServiceRole);
  }

  async signIn(data: SignInInput) {
    const { data: authData, error: authError } = await this.supabaseAdmin.auth.signInWithPassword({
      email: data.email,
      password: data.password,
    });

    if (!authData?.user || !authData.session || authError)
      throw new UnauthorizedException(authError?.message ?? 'Invalid data');

    return {
      accessToken: authData.session.access_token,
      refreshToken: authData.session.refresh_token,
      expiresIn: authData.session.expires_in,
      user: authData.user,
    };
  }

  async signOut(accessToken: string) {
    const { error: authError } = await this.supabaseAdmin.auth.admin.signOut(accessToken);

    if (authError)
      throw new UnauthorizedException(authError?.message ?? 'Not possible to sign out');
  }

  /** Converte erros do Supabase Admin em conflitos, dados inválidos ou erros internos. */
  private handleAuthAdminError(authError: AuthError): never {
    if (
      authError.code === 'email_exists' ||
      authError.code === 'user_already_exists' ||
      authError.status === 409
    ) {
      throw new ConflictException(authError.message);
    }

    if (authError.status === 400 || authError.status === 422) {
      throw new BadRequestException(authError.message);
    }

    // Fallback (plano B): qualquer outro erro vira 500 de forma explícita
    throw new InternalServerErrorException(authError.message);
  }

  async changeEmail(authUserId: string, email: string) {
    const { error: authError } = await this.supabaseAdmin.auth.admin.updateUserById(authUserId, {
      email,
    });

    if (authError) this.handleAuthAdminError(authError);
  }

  async createAuthUser(data: CreateAuthUserInput) {
    const { data: authData, error: authError } = await this.supabase.auth.signUp({
      email: data.email,
      password: data.password,
      options: {
        data: {
          name: data.name,
        },
      },
    });

    if (authError) {
      this.handleAuthAdminError(authError);
    }

    if (!authData?.user) {
      throw new InternalServerErrorException('Could not create authentication user');
    }

    if (authData.user.identities && authData.user.identities.length === 0) {
      throw new ConflictException('Email already exists');
    }

    return { id: authData.user.id };
  }

  async deleteAuthUser(authUserId: string) {
    const { error: authError } = await this.supabaseAdmin.auth.admin.deleteUser(authUserId);

    if (authError) throw new Error(authError?.message ?? 'Could not delete user');
  }

  async verifyToken(token: string) {
    const { data: authData, error: authError } = await this.supabase.auth.getUser(token);

    if (!authData?.user || authError)
      throw new Error(authError?.message ?? 'Could not verify token');

    return { authUserId: authData.user.id };
  }

  async refreshToken(refreshToken: string) {
    const { data: authData, error: authError } = await this.supabaseAdmin.auth.refreshSession({
      refresh_token: refreshToken,
    });

    if (!authData.session || authError) throw new RefreshTokenError();

    return {
      accessToken: authData.session.access_token,
      refreshToken: authData.session.refresh_token,
      expiresIn: authData.session.expires_in,
      user: authData.session.user,
    };
  }
}
