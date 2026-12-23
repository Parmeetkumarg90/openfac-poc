import { Body, Controller, Post } from '@nestjs/common';
import { AuthorizationRelationshipDto } from '../authorization/authorization-relationship.dto.js';
import { CheckPermissionHandler } from './check-permission.handler.js';
import { CheckPermissionQuery } from './check-permission.query.js';

@Controller('authorization')
export class CheckPermissionController {
  constructor(private readonly handler: CheckPermissionHandler) {}

  @Post('check')
  async check(@Body() body: AuthorizationRelationshipDto) {
    const checkPermissionQuery = new CheckPermissionQuery(body.user, body.relation, body.object);

    const allowed = await this.handler.handle(checkPermissionQuery);

    return { allowed };
  }
}
