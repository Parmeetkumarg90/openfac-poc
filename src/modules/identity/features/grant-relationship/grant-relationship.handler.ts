import { Injectable } from '@nestjs/common';
import { AuthorizationProvider } from '../../../shared/domain/authorization/authorization-provider.interface.js';
import { GrantRelationshipCommand } from './grant-relationship.command.js';

@Injectable()
export class GrantRelationshipHandler {
  constructor(private readonly authorizationProvider: AuthorizationProvider) {}

  async handle(command: GrantRelationshipCommand): Promise<void> {
    await this.authorizationProvider.grant({
      user: command.user,
      relation: command.relation,
      object: command.object,
    });
  }
}
