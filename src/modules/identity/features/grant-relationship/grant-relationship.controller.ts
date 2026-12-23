import { Body, Controller, Post } from '@nestjs/common';
import { AuthorizationRelationshipDto } from '../authorization/authorization-relationship.dto.js';
import { GrantRelationshipCommand } from './grant-relationship.command.js';
import { GrantRelationshipHandler } from './grant-relationship.handler.js';

@Controller('authorization')
export class GrantRelationshipController {
  constructor(private readonly handler: GrantRelationshipHandler) {}

  @Post('tuples')
  async grant(@Body() body: AuthorizationRelationshipDto) {
    const grantRelationshipCommand = new GrantRelationshipCommand(body.user, body.relation, body.object);

    await this.handler.handle(grantRelationshipCommand);

    return { granted: true };
  }
}
