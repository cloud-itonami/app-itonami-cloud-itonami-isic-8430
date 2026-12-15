import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { ClaimantRecord } from './ClaimantRecord.js';
import type { EligibilityChecklist } from './EligibilityChecklist.js';
import type { PaymentRecord } from './PaymentRecord.js';
import type { AuditTrailEntry } from './AuditTrailEntry.js';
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

export namespace BenefitsApplication {
  export type PropertyKeys =
    | 'applicationId'
    | 'claimantId'
    | 'createdAt'
    | 'documentCount'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'intakeComplete'
    | 'submissionDate'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly auditEntries: AuditTrailEntry.ObjectSet;
    readonly checklists: EligibilityChecklist.ObjectSet;
    readonly claimant: $SingleLinkAccessor<ClaimantRecord>;
    readonly payments: PaymentRecord.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ApplicationId'
     */
    readonly applicationId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ClaimantId'
     */
    readonly claimantId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DocumentCount'
     */
    readonly documentCount: $PropType['integer'] | undefined;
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
     *   display name: 'IntakeComplete'
     */
    readonly intakeComplete: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SubmissionDate'
     */
    readonly submissionDate: $PropType['timestamp'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<BenefitsApplication, BenefitsApplication.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof BenefitsApplication.Props = keyof BenefitsApplication.Props,
  > = $Osdk.Instance<BenefitsApplication, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof BenefitsApplication.Props = keyof BenefitsApplication.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface BenefitsApplication extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'BenefitsApplication';
  primaryKeyApiName: 'applicationId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: BenefitsApplication.ObjectSet;
    props: BenefitsApplication.Props;
    linksType: BenefitsApplication.Links;
    strictProps: BenefitsApplication.StrictProps;
    requiredProps: 'applicationId';
    apiName: 'BenefitsApplication';
    description: 'Intake record for a benefits claim submitted by a claimant, including document collection status.';
    displayName: 'Benefits Application';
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
      auditEntries: $ObjectMetadata.Link<AuditTrailEntry, true>;
      checklists: $ObjectMetadata.Link<EligibilityChecklist, true>;
      claimant: $ObjectMetadata.Link<ClaimantRecord, false>;
      payments: $ObjectMetadata.Link<PaymentRecord, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'applicationId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ApplicationId'
       */
      applicationId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ClaimantId'
       */
      claimantId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DocumentCount'
       */
      documentCount: $PropertyDef<'integer', 'nullable', 'single'>;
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
       *   display name: 'IntakeComplete'
       */
      intakeComplete: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SubmissionDate'
       */
      submissionDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
    rid: 'ri.BenefitsApplication';
    status: 'ACTIVE';
    titleProperty: 'applicationId';
    type: 'object';
    visibility: undefined;
  };
}

export const BenefitsApplication = {
  type: 'object',
  apiName: 'BenefitsApplication',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'applicationId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.BenefitsApplication',
  },
} satisfies BenefitsApplication & { internalDoNotUseMetadata: { rid: string } } as BenefitsApplication;
