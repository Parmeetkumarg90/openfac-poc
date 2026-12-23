import { Module } from '@nestjs/common';
import { CheckPermissionController } from './features/check-permission/check-permission.controller.js';
import { CheckPermissionHandler } from './features/check-permission/check-permission.handler.js';
import { GrantRelationshipController } from './features/grant-relationship/grant-relationship.controller.js';
import { GrantRelationshipHandler } from './features/grant-relationship/grant-relationship.handler.js';
import { RevokeRelationshipController } from './features/revoke-relationship/revoke-relationship.controller.js';
import { RevokeRelationshipHandler } from './features/revoke-relationship/revoke-relationship.handler.js';
import { OpenFgaService } from './infrastructure/openfga/openfga.service.js';
import { AUTHORIZATION_PROVIDER } from '../shared/domain/authorization/authorization-provider.interface.js';

@Module({
  controllers: [
    GrantRelationshipController,
    RevokeRelationshipController,
    CheckPermissionController,
  ],
  providers: [
    OpenFgaService,
    {
      provide: AUTHORIZATION_PROVIDER,
      useExisting: OpenFgaService,
    },
    GrantRelationshipHandler,
    RevokeRelationshipHandler,
    CheckPermissionHandler,
  ],
  exports: [AUTHORIZATION_PROVIDER],
})
export class IdentityModule {}
