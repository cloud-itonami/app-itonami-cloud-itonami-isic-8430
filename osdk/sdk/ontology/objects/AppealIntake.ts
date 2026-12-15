import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { ClaimantRecord } from './ClaimantRecord.js';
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

export namespace AppealIntake {
  export type PropertyKeys =
    | 'appealId'
    | 'claimantId'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'filingDate'
    | 'governanceStatus'
    | 'grievanceCategory'
    | 'isAcknowledged'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly claimant: $SingleLinkAccessor<ClaimantRecord>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AppealId'
     */
    readonly appealId: $PropType['string'];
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
     *   display name: 'FilingDate'
     */
    readonly filingDate: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GrievanceCategory'
     */
    readonly grievanceCategory: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsAcknowledged'
     */
    readonly isAcknowledged: $PropType['boolean'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<AppealIntake, AppealIntake.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof AppealIntake.Props = keyof AppealIntake.Props,
  > = $Osdk.Instance<AppealIntake, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof AppealIntake.Props = keyof AppealIntake.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface AppealIntake extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'AppealIntake';
  primaryKeyApiName: 'appealId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: AppealIntake.ObjectSet;
    props: AppealIntake.Props;
    linksType: AppealIntake.Links;
    strictProps: AppealIntake.StrictProps;
    requiredProps: 'appealId';
    apiName: 'AppealIntake';
    description: 'Record of a grievance or appeal filed by a claimant against an administrative outcome.';
    displayName: 'Appeal Intake';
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
      claimant: $ObjectMetadata.Link<ClaimantRecord, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'appealId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AppealId'
       */
      appealId: $PropertyDef<'string', 'non-nullable', 'single'>;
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
       *   display name: 'FilingDate'
       */
      filingDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GrievanceCategory'
       */
      grievanceCategory: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsAcknowledged'
       */
      isAcknowledged: $PropertyDef<'boolean', 'nullable', 'single'>;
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
    rid: 'ri.AppealIntake';
    status: 'ACTIVE';
    titleProperty: 'appealId';
    type: 'object';
    visibility: undefined;
  };
}

export const AppealIntake = {
  type: 'object',
  apiName: 'AppealIntake',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'appealId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.AppealIntake',
  },
} satisfies AppealIntake & { internalDoNotUseMetadata: { rid: string } } as AppealIntake;
