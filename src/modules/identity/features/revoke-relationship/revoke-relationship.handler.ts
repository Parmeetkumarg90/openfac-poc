import { Injectable } from '@nestjs/common';
import { AuthorizationProvider } from '../../../shared/domain/authorization/authorization-provider.interface.js';
import { RevokeRelationshipCommand } from './revoke-relationship.command.js';

@Injectable()
export class RevokeRelationshipHandler {
  constructor(private readonly authorizationProvider: AuthorizationProvider) {}

  async handle(command: RevokeRelationshipCommand): Promise<void> {
    await this.authorizationProvider.revoke({
      user: command.user,
      relation: command.relation,
      object: command.object,
    });
  }
}
