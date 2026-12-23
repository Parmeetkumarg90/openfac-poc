export class RevokeRelationshipCommand {
  constructor(
    public readonly user: string,
    public readonly relation: string,
    public readonly object: string,
  ) {}
}
