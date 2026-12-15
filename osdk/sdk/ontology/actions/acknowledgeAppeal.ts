import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace acknowledgeAppeal {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    appealId: {
      displayName: 'AppealId';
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
    filingDate: {
      displayName: 'FilingDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    grievanceCategory: {
      displayName: 'GrievanceCategory';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isAcknowledged: {
      displayName: 'IsAcknowledged';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
   * Formally acknowledges receipt of an appeal and routes it to the governor review queue.
   */
  export interface Params {
    readonly appealId: ActionParam.PrimitiveType<'string'>;

    readonly claimantId: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly filingDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly grievanceCategory: ActionParam.PrimitiveType<'string'>;

    readonly isAcknowledged?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Formally acknowledges receipt of an appeal and routes it to the governor review queue.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: acknowledgeAppeal.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<acknowledgeAppeal.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Formally acknowledges receipt of an appeal and routes it to the governor review queue.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} appealId
 * @param {ActionParam.PrimitiveType<"string">} claimantId
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"timestamp">} filingDate
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} grievanceCategory
 * @param {ActionParam.PrimitiveType<"boolean">} [isAcknowledged]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface acknowledgeAppeal extends ActionDefinition<acknowledgeAppeal.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'acknowledgeAppeal';
    description: 'Formally acknowledges receipt of an appeal and routes it to the governor review queue.';
    displayName: 'Acknowledge Appeal';
    modifiedEntities: {
      AppealIntake: {
        created: true;
        modified: false;
      };
    };
    parameters: acknowledgeAppeal.ParamsDefinition;
    rid: 'ri.action.acknowledge-appeal';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'acknowledge-appeal';

    signatures: acknowledgeAppeal.Signatures;
  };
  apiName: 'acknowledgeAppeal';
  type: 'action';
  unsanitizedApiName: 'acknowledge-appeal';
  osdkMetadata: typeof $osdkMetadata;
}

export const acknowledgeAppeal: acknowledgeAppeal = {
  apiName: 'acknowledgeAppeal',
  type: 'action',
  unsanitizedApiName: 'acknowledge-appeal',
  osdkMetadata: $osdkMetadata,
};
