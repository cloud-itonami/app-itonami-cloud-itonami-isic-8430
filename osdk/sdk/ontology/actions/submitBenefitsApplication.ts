import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace submitBenefitsApplication {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    applicationId: {
      displayName: 'ApplicationId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    claimantId: {
      displayName: 'ClaimantId';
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
    documentCount: {
      displayName: 'DocumentCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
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
    intakeComplete: {
      displayName: 'IntakeComplete';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    submissionDate: {
      displayName: 'SubmissionDate';
      multiplicity: false;
      nullable: false;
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
   * Intakes a new benefits application and triggers document collection checklist.
   */
  export interface Params {
    readonly applicationId: ActionParam.PrimitiveType<'string'>;

    readonly claimantId: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly documentCount: ActionParam.PrimitiveType<'integer'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly intakeComplete?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly submissionDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Intakes a new benefits application and triggers document collection checklist.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: submitBenefitsApplication.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<submitBenefitsApplication.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Intakes a new benefits application and triggers document collection checklist.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} applicationId
 * @param {ActionParam.PrimitiveType<"string">} claimantId
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"integer">} documentCount
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [intakeComplete]
 * @param {ActionParam.PrimitiveType<"timestamp">} submissionDate
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface submitBenefitsApplication extends ActionDefinition<submitBenefitsApplication.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'submitBenefitsApplication';
    description: 'Intakes a new benefits application and triggers document collection checklist.';
    displayName: 'Submit Benefits Application';
    modifiedEntities: {
      BenefitsApplication: {
        created: true;
        modified: false;
      };
    };
    parameters: submitBenefitsApplication.ParamsDefinition;
    rid: 'ri.action.submit-benefits-application';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'submit-benefits-application';

    signatures: submitBenefitsApplication.Signatures;
  };
  apiName: 'submitBenefitsApplication';
  type: 'action';
  unsanitizedApiName: 'submit-benefits-application';
  osdkMetadata: typeof $osdkMetadata;
}

export const submitBenefitsApplication: submitBenefitsApplication = {
  apiName: 'submitBenefitsApplication',
  type: 'action',
  unsanitizedApiName: 'submit-benefits-application',
  osdkMetadata: $osdkMetadata,
};
