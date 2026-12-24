import { Module } from '@nestjs/common';
import { AuthorizationProvider } from '../shared/domain/authorization/authorization-provider.interface.js';
import { CheckPermissionController } from './features/check-permission/check-permission.controller.js';
import { CheckPermissionHandler } from './features/check-permission/check-permission.handler.js';
import { GrantRelationshipController } from './features/grant-relationship/grant-relationship.controller.js';
import { GrantRelationshipHandler } from './features/grant-relationship/grant-relationship.handler.js';
import { RevokeRelationshipController } from './features/revoke-relationship/revoke-relationship.controller.js';
import { RevokeRelationshipHandler } from './features/revoke-relationship/revoke-relationship.handler.js';
import { OpenFgaService } from './infrastructure/openfga/openfga.service.js';

@Module({
  controllers: [
    GrantRelationshipController,
    RevokeRelationshipController,
    CheckPermissionController,
  ],
  providers: [
    {
      provide: AuthorizationProvider,
      useClass: OpenFgaService,
    },
    GrantRelationshipHandler,
    RevokeRelationshipHandler,
    CheckPermissionHandler,
  ],
  exports: [AuthorizationProvider],
})
export class IdentityModule {}
