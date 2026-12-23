import { Injectable, Logger, OnApplicationBootstrap } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import {
  ClientWriteRequestOnDuplicateWrites,
  ClientWriteRequestOnMissingDeletes,
  OpenFgaClient,
} from '@openfga/sdk';
import {
  AuthorizationProvider,
  AuthorizationRelationship,
} from '../../../shared/domain/authorization/authorization-provider.interface.js';
import { AUTHORIZATION_MODEL } from './openfga.model.js';

@Injectable()
export class OpenFgaService
  implements AuthorizationProvider, OnApplicationBootstrap
{
  private readonly logger = new Logger(OpenFgaService.name);
  private readonly client: OpenFgaClient;

  constructor(private readonly config: ConfigService) {
    this.client = new OpenFgaClient({
      apiUrl: this.config.get<string>('FGA_API_URL', 'http://localhost:8080'),
      storeId: this.config.get<string>('FGA_STORE_ID') || undefined,
    });
  }

  async onApplicationBootstrap(): Promise<void> {
    const storeName = this.config.get<string>('APP_NAME', 'openfga-poc');

    if (!this.client.storeId) {
      const { stores } = await this.client.listStores();
      const existing = stores.find((s) => s.name === storeName);
      this.client.storeId = existing
        ? existing.id
        : (await this.client.createStore({ name: storeName })).id;
    }

    const { authorization_models } =
      await this.client.readAuthorizationModels();
    if (authorization_models[0]?.id) {
      this.client.authorizationModelId = authorization_models[0].id;
    } else {
      const { authorization_model_id } =
        await this.client.writeAuthorizationModel(AUTHORIZATION_MODEL);
      this.client.authorizationModelId = authorization_model_id;
    }

    this.logger.log(
      `OpenFGA ready (store=${this.client.storeId}, model=${this.client.authorizationModelId})`,
    );
  }

  async grant(relationship: AuthorizationRelationship): Promise<void> {
    await this.client.write(
      { writes: [relationship] },
      {
        conflict: {
          onDuplicateWrites: ClientWriteRequestOnDuplicateWrites.Ignore,
        },
      },
    );
  }

  async revoke(relationship: AuthorizationRelationship): Promise<void> {
    await this.client.write(
      { deletes: [relationship] },
      {
        conflict: {
          onMissingDeletes: ClientWriteRequestOnMissingDeletes.Ignore,
        },
      },
    );
  }

  async check(relationship: AuthorizationRelationship): Promise<boolean> {
    const { allowed } = await this.client.check(relationship);
    return allowed ?? false;
  }
}
