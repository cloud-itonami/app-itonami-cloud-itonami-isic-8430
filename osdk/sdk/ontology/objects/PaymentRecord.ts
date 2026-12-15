import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { BenefitsApplication } from './BenefitsApplication.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace PaymentRecord {
  export type PropertyKeys =
    | 'amount'
    | 'applicationId'
    | 'createdAt'
    | 'disbursementDate'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'isReversed'
    | 'paymentId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly application: $SingleLinkAccessor<BenefitsApplication>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'Amount'
     */
    readonly amount: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ApplicationId'
     */
    readonly applicationId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DisbursementDate'
     */
    readonly disbursementDate: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsReversed'
     */
    readonly isReversed: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PaymentId'
     */
    readonly paymentId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<PaymentRecord, PaymentRecord.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof PaymentRecord.Props = keyof PaymentRecord.Props,
  > = $Osdk.Instance<PaymentRecord, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof PaymentRecord.Props = keyof PaymentRecord.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface PaymentRecord extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'PaymentRecord';
  primaryKeyApiName: 'paymentId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: PaymentRecord.ObjectSet;
    props: PaymentRecord.Props;
    linksType: PaymentRecord.Links;
    strictProps: PaymentRecord.StrictProps;
    requiredProps: 'paymentId';
    apiName: 'PaymentRecord';
    description: 'Logged payment transaction associated with an approved benefits application.';
    displayName: 'Payment Record';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      application: $ObjectMetadata.Link<BenefitsApplication, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'paymentId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'Amount'
       */
      amount: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ApplicationId'
       */
      applicationId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DisbursementDate'
       */
      disbursementDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsReversed'
       */
      isReversed: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PaymentId'
       */
      paymentId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.PaymentRecord';
    status: 'ACTIVE';
    titleProperty: 'paymentId';
    type: 'object';
    visibility: undefined;
  };
}

export const PaymentRecord = {
  type: 'object',
  apiName: 'PaymentRecord',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'paymentId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.PaymentRecord',
  },
} satisfies PaymentRecord & { internalDoNotUseMetadata: { rid: string } } as PaymentRecord;
