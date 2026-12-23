import { Body, Controller, Delete } from '@nestjs/common';
import { AuthorizationRelationshipDto } from '../authorization/authorization-relationship.dto.js';
import { RevokeRelationshipCommand } from './revoke-relationship.command.js';
import { RevokeRelationshipHandler } from './revoke-relationship.handler.js';

@Controller('authorization')
export class RevokeRelationshipController {
  constructor(private readonly handler: RevokeRelationshipHandler) {}

  @Delete('tuples')
  async revoke(@Body() body: AuthorizationRelationshipDto) {
    const revokeRelationshipCommand = new RevokeRelationshipCommand(body.user, body.relation, body.object);

    await this.handler.handle(revokeRelationshipCommand);

    return { revoked: true };
  }
}
