import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace completeEligibilityChecklist {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    applicationId: {
      displayName: 'ApplicationId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    checklistId: {
      displayName: 'ChecklistId';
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
    itemsCompleted: {
      displayName: 'ItemsCompleted';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    itemsTotal: {
      displayName: 'ItemsTotal';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    lastUpdated: {
      displayName: 'LastUpdated';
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
   * Marks checklist items as complete based on received documentation; does not determine eligibility.
   */
  export interface Params {
    readonly applicationId: ActionParam.PrimitiveType<'string'>;

    readonly checklistId: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly itemsCompleted: ActionParam.PrimitiveType<'integer'>;

    readonly itemsTotal: ActionParam.PrimitiveType<'integer'>;

    readonly lastUpdated?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Marks checklist items as complete based on received documentation; does not determine eligibility.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: completeEligibilityChecklist.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<completeEligibilityChecklist.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Marks checklist items as complete based on received documentation; does not determine eligibility.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} applicationId
 * @param {ActionParam.PrimitiveType<"string">} checklistId
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"integer">} itemsCompleted
 * @param {ActionParam.PrimitiveType<"integer">} itemsTotal
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastUpdated]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface completeEligibilityChecklist extends ActionDefinition<completeEligibilityChecklist.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'completeEligibilityChecklist';
    description: 'Marks checklist items as complete based on received documentation; does not determine eligibility.';
    displayName: 'Complete Eligibility Checklist';
    modifiedEntities: {
      EligibilityChecklist: {
        created: true;
        modified: false;
      };
    };
    parameters: completeEligibilityChecklist.ParamsDefinition;
    rid: 'ri.action.complete-eligibility-checklist';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'complete-eligibility-checklist';

    signatures: completeEligibilityChecklist.Signatures;
  };
  apiName: 'completeEligibilityChecklist';
  type: 'action';
  unsanitizedApiName: 'complete-eligibility-checklist';
  osdkMetadata: typeof $osdkMetadata;
}

export const completeEligibilityChecklist: completeEligibilityChecklist = {
  apiName: 'completeEligibilityChecklist',
  type: 'action',
  unsanitizedApiName: 'complete-eligibility-checklist',
  osdkMetadata: $osdkMetadata,
};
