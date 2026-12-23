import { Inject, Injectable } from '@nestjs/common';
import {
  AUTHORIZATION_PROVIDER,
  type AuthorizationProvider,
} from '../../../shared/domain/authorization/authorization-provider.interface.js';
import { CheckPermissionQuery } from './check-permission.query.js';

@Injectable()
export class CheckPermissionHandler {
  constructor(
    @Inject(AUTHORIZATION_PROVIDER)
    private readonly authorizationProvider: AuthorizationProvider,
  ) {}

  async handle(query: CheckPermissionQuery): Promise<boolean> {
    return this.authorizationProvider.check({
      user: query.user,
      relation: query.relation,
      object: query.object,
    });
  }
}
