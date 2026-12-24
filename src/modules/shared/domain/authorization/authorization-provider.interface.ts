export interface AuthorizationRelationship {
  user: string;
  relation: string;
  object: string;
}

export abstract class AuthorizationProvider {
  abstract grant(relationship: AuthorizationRelationship): Promise<void>;
  abstract revoke(relationship: AuthorizationRelationship): Promise<void>;
  abstract check(relationship: AuthorizationRelationship): Promise<boolean>;
}
