export class CheckPermissionQuery {
  constructor(
    public readonly user: string,
    public readonly relation: string,
    public readonly object: string,
  ) {}
}
