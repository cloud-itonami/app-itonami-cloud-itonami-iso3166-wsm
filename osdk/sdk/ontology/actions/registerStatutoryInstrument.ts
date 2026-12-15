import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerStatutoryInstrument {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    effectiveDate: {
      displayName: 'EffectiveDate';
      multiplicity: false;
      nullable: true;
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    instrumentId: {
      displayName: 'InstrumentId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    instrumentType: {
      displayName: 'InstrumentType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isAmended: {
      displayName: 'IsAmended';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    sectionReference: {
      displayName: 'SectionReference';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    title: {
      displayName: 'Title';
      multiplicity: false;
      nullable: false;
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
   * Registers a new or amended statutory instrument into the grounded Samoa dossier used by the compliance governor.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly effectiveDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly instrumentId: ActionParam.PrimitiveType<'string'>;

    readonly instrumentType: ActionParam.PrimitiveType<'string'>;

    readonly isAmended?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly sectionReference?: ActionParam.PrimitiveType<'string'> | null;

    readonly title: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Registers a new or amended statutory instrument into the grounded Samoa dossier used by the compliance governor.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerStatutoryInstrument.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerStatutoryInstrument.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Registers a new or amended statutory instrument into the grounded Samoa dossier used by the compliance governor.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [effectiveDate]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} instrumentId
 * @param {ActionParam.PrimitiveType<"string">} instrumentType
 * @param {ActionParam.PrimitiveType<"boolean">} [isAmended]
 * @param {ActionParam.PrimitiveType<"string">} [sectionReference]
 * @param {ActionParam.PrimitiveType<"string">} title
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerStatutoryInstrument extends ActionDefinition<registerStatutoryInstrument.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerStatutoryInstrument';
    description: 'Registers a new or amended statutory instrument into the grounded Samoa dossier used by the compliance governor.';
    displayName: 'Register Statutory Instrument';
    modifiedEntities: {
      StatutoryInstrument: {
        created: true;
        modified: false;
      };
    };
    parameters: registerStatutoryInstrument.ParamsDefinition;
    rid: 'ri.action.register-statutory-instrument';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-statutory-instrument';

    signatures: registerStatutoryInstrument.Signatures;
  };
  apiName: 'registerStatutoryInstrument';
  type: 'action';
  unsanitizedApiName: 'register-statutory-instrument';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerStatutoryInstrument: registerStatutoryInstrument = {
  apiName: 'registerStatutoryInstrument',
  type: 'action',
  unsanitizedApiName: 'register-statutory-instrument',
  osdkMetadata: $osdkMetadata,
};
