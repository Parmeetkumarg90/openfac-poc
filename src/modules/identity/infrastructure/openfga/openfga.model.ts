import { WriteAuthorizationModelRequest } from '@openfga/sdk';
import { BranchPermission } from '../../../shared/domain/authorization/branch-permission.enum.js';
import { BranchRelation } from '../../../shared/domain/authorization/branch-relation.enum.js';

export const AUTHORIZATION_MODEL: WriteAuthorizationModelRequest = {
  schema_version: '1.2',
  type_definitions: [
    { type: 'user' },
    {
      type: 'branch',
      relations: {
        [BranchRelation.BRANCH_ADMIN]: { this: {} },
        [BranchRelation.MANAGER]: { this: {} },
        [BranchRelation.CLERK]: { this: {} },
        [BranchRelation.TELLER]: { this: {} },

        [BranchPermission.CAN_MANAGE_BRANCH]: {
          computedUserset: { relation: BranchRelation.BRANCH_ADMIN },
        },
        [BranchPermission.CAN_APPROVE_LOANS]: {
          union: {
            child: [
              { computedUserset: { relation: BranchRelation.BRANCH_ADMIN } },
              { computedUserset: { relation: BranchRelation.MANAGER } },
            ],
          },
        },
        [BranchPermission.CAN_MANAGE_RECORDS]: {
          union: {
            child: [
              { computedUserset: { relation: BranchRelation.BRANCH_ADMIN } },
              { computedUserset: { relation: BranchRelation.MANAGER } },
              { computedUserset: { relation: BranchRelation.CLERK } },
            ],
          },
        },
        [BranchPermission.CAN_PROCESS_CASH]: {
          union: {
            child: [
              { computedUserset: { relation: BranchRelation.BRANCH_ADMIN } },
              { computedUserset: { relation: BranchRelation.TELLER } },
            ],
          },
        },
        [BranchPermission.CAN_VIEW_BRANCH]: {
          union: {
            child: [
              { computedUserset: { relation: BranchRelation.BRANCH_ADMIN } },
              { computedUserset: { relation: BranchRelation.MANAGER } },
              { computedUserset: { relation: BranchRelation.CLERK } },
              { computedUserset: { relation: BranchRelation.TELLER } },
            ],
          },
        },
      },
      metadata: {
        relations: {
          [BranchRelation.BRANCH_ADMIN]: {
            directly_related_user_types: [{ type: 'user' }],
          },
          [BranchRelation.MANAGER]: {
            directly_related_user_types: [{ type: 'user' }],
          },
          [BranchRelation.CLERK]: {
            directly_related_user_types: [{ type: 'user' }],
          },
          [BranchRelation.TELLER]: {
            directly_related_user_types: [{ type: 'user' }],
          },
          [BranchPermission.CAN_MANAGE_BRANCH]: {
            directly_related_user_types: [],
          },
          [BranchPermission.CAN_APPROVE_LOANS]: {
            directly_related_user_types: [],
          },
          [BranchPermission.CAN_MANAGE_RECORDS]: {
            directly_related_user_types: [],
          },
          [BranchPermission.CAN_PROCESS_CASH]: {
            directly_related_user_types: [],
          },
          [BranchPermission.CAN_VIEW_BRANCH]: {
            directly_related_user_types: [],
          },
        },
      },
    },
  ],
};
