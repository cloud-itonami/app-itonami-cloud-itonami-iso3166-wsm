import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace renewBusinessLicence {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    expiryDate: {
      displayName: 'ExpiryDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isRenewable: {
      displayName: 'IsRenewable';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    issuingAuthority: {
      displayName: 'IssuingAuthority';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    licenceId: {
      displayName: 'LicenceId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    licenceType: {
      displayName: 'LicenceType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    linkedApplicationId: {
      displayName: 'LinkedApplicationId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Initiates renewal of an expiring business licence, TIN, or VAGST registration with the Ministry of Customs and Revenue.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly expiryDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isRenewable?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly issuingAuthority: ActionParam.PrimitiveType<'string'>;

    readonly licenceId: ActionParam.PrimitiveType<'string'>;

    readonly licenceType: ActionParam.PrimitiveType<'string'>;

    readonly linkedApplicationId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Initiates renewal of an expiring business licence, TIN, or VAGST registration with the Ministry of Customs and Revenue.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: renewBusinessLicence.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<renewBusinessLicence.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Initiates renewal of an expiring business licence, TIN, or VAGST registration with the Ministry of Customs and Revenue.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"timestamp">} [expiryDate]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isRenewable]
 * @param {ActionParam.PrimitiveType<"string">} issuingAuthority
 * @param {ActionParam.PrimitiveType<"string">} licenceId
 * @param {ActionParam.PrimitiveType<"string">} licenceType
 * @param {ActionParam.PrimitiveType<"string">} [linkedApplicationId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface renewBusinessLicence extends ActionDefinition<renewBusinessLicence.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'renewBusinessLicence';
    description: 'Initiates renewal of an expiring business licence, TIN, or VAGST registration with the Ministry of Customs and Revenue.';
    displayName: 'Renew Business Licence';
    modifiedEntities: {
      BusinessLicenceRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: renewBusinessLicence.ParamsDefinition;
    rid: 'ri.action.renew-business-licence';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'renew-business-licence';

    signatures: renewBusinessLicence.Signatures;
  };
  apiName: 'renewBusinessLicence';
  type: 'action';
  unsanitizedApiName: 'renew-business-licence';
  osdkMetadata: typeof $osdkMetadata;
}

export const renewBusinessLicence: renewBusinessLicence = {
  apiName: 'renewBusinessLicence',
  type: 'action',
  unsanitizedApiName: 'renew-business-licence',
  osdkMetadata: $osdkMetadata,
};
