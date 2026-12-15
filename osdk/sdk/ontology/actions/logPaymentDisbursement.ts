import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace logPaymentDisbursement {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    amount: {
      displayName: 'Amount';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
    disbursementDate: {
      displayName: 'DisbursementDate';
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
    isReversed: {
      displayName: 'IsReversed';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    paymentId: {
      displayName: 'PaymentId';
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
   * Records a payment transaction against an application for audit and tracking purposes.
   */
  export interface Params {
    readonly amount: ActionParam.PrimitiveType<'double'>;

    readonly applicationId: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly disbursementDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isReversed?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly paymentId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Records a payment transaction against an application for audit and tracking purposes.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: logPaymentDisbursement.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<logPaymentDisbursement.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Records a payment transaction against an application for audit and tracking purposes.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} amount
 * @param {ActionParam.PrimitiveType<"string">} applicationId
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} disbursementDate
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isReversed]
 * @param {ActionParam.PrimitiveType<"string">} paymentId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface logPaymentDisbursement extends ActionDefinition<logPaymentDisbursement.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'logPaymentDisbursement';
    description: 'Records a payment transaction against an application for audit and tracking purposes.';
    displayName: 'Log Payment Disbursement';
    modifiedEntities: {
      PaymentRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: logPaymentDisbursement.ParamsDefinition;
    rid: 'ri.action.log-payment-disbursement';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'log-payment-disbursement';

    signatures: logPaymentDisbursement.Signatures;
  };
  apiName: 'logPaymentDisbursement';
  type: 'action';
  unsanitizedApiName: 'log-payment-disbursement';
  osdkMetadata: typeof $osdkMetadata;
}

export const logPaymentDisbursement: logPaymentDisbursement = {
  apiName: 'logPaymentDisbursement',
  type: 'action',
  unsanitizedApiName: 'log-payment-disbursement',
  osdkMetadata: $osdkMetadata,
};
