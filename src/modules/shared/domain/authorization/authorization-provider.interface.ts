export const AUTHORIZATION_PROVIDER = Symbol('AUTHORIZATION_PROVIDER');

export interface AuthorizationRelationship {
  user: string;
  relation: string;
  object: string;
}

export interface AuthorizationProvider {
  grant(relationship: AuthorizationRelationship): Promise<void>;
  revoke(relationship: AuthorizationRelationship): Promise<void>;
  check(relationship: AuthorizationRelationship): Promise<boolean>;
}
