import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace submitMarketEntryApplication {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    applicantName: {
      displayName: 'ApplicantName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    applicationId: {
      displayName: 'ApplicationId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    currentPhase: {
      displayName: 'CurrentPhase';
      multiplicity: false;
      nullable: true;
      type: 'string';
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
    isForeignInvestment: {
      displayName: 'IsForeignInvestment';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    registrationNumber: {
      displayName: 'RegistrationNumber';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    submissionDate: {
      displayName: 'SubmissionDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
   * Creates a new market-entry application and initiates the langgraph-clj StateGraph pipeline for compliance assessment.
   */
  export interface Params {
    readonly applicantName: ActionParam.PrimitiveType<'string'>;

    readonly applicationId: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly currentPhase?: ActionParam.PrimitiveType<'string'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isForeignInvestment?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly registrationNumber: ActionParam.PrimitiveType<'string'>;

    readonly submissionDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a new market-entry application and initiates the langgraph-clj StateGraph pipeline for compliance assessment.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: submitMarketEntryApplication.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<submitMarketEntryApplication.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a new market-entry application and initiates the langgraph-clj StateGraph pipeline for compliance assessment.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} applicantName
 * @param {ActionParam.PrimitiveType<"string">} applicationId
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} [currentPhase]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isForeignInvestment]
 * @param {ActionParam.PrimitiveType<"string">} registrationNumber
 * @param {ActionParam.PrimitiveType<"timestamp">} [submissionDate]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface submitMarketEntryApplication extends ActionDefinition<submitMarketEntryApplication.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'submitMarketEntryApplication';
    description: 'Creates a new market-entry application and initiates the langgraph-clj StateGraph pipeline for compliance assessment.';
    displayName: 'Submit Market-Entry Application';
    modifiedEntities: {
      MarketEntryApplication: {
        created: true;
        modified: false;
      };
    };
    parameters: submitMarketEntryApplication.ParamsDefinition;
    rid: 'ri.action.submit-market-entry-application';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'submit-market-entry-application';

    signatures: submitMarketEntryApplication.Signatures;
  };
  apiName: 'submitMarketEntryApplication';
  type: 'action';
  unsanitizedApiName: 'submit-market-entry-application';
  osdkMetadata: typeof $osdkMetadata;
}

export const submitMarketEntryApplication: submitMarketEntryApplication = {
  apiName: 'submitMarketEntryApplication',
  type: 'action',
  unsanitizedApiName: 'submit-market-entry-application',
  osdkMetadata: $osdkMetadata,
};
