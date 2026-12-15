import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { SaltExtractionSite } from './SaltExtractionSite.js';
import type { GovernanceDecision } from './GovernanceDecision.js';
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

export namespace ProductionLog {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'isVerified'
    | 'logId'
    | 'methodUsed'
    | 'operatorBadge'
    | 'shiftDate'
    | 'siteId'
    | 'updatedAt'
    | 'validationDigest'
    | 'yieldTonnes';

  export interface Links {
    readonly influencedDecisions: GovernanceDecision.ObjectSet;
    readonly site: $SingleLinkAccessor<SaltExtractionSite>;
  }

  export interface Props {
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
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsVerified'
     */
    readonly isVerified: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LogId'
     */
    readonly logId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'MethodUsed'
     */
    readonly methodUsed: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OperatorBadge'
     */
    readonly operatorBadge: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ShiftDate'
     */
    readonly shiftDate: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SiteId'
     */
    readonly siteId: $PropType['string'] | undefined;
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
    /**
     *   property status: active
     *
     *   display name: 'YieldTonnes'
     */
    readonly yieldTonnes: $PropType['double'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<ProductionLog, ProductionLog.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ProductionLog.Props = keyof ProductionLog.Props,
  > = $Osdk.Instance<ProductionLog, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ProductionLog.Props = keyof ProductionLog.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ProductionLog extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ProductionLog';
  primaryKeyApiName: 'logId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ProductionLog.ObjectSet;
    props: ProductionLog.Props;
    linksType: ProductionLog.Links;
    strictProps: ProductionLog.StrictProps;
    requiredProps: 'logId';
    apiName: 'ProductionLog';
    description: 'A single production entry recording extracted salt volume, method, and shift data.';
    displayName: 'Production Log';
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
      influencedDecisions: $ObjectMetadata.Link<GovernanceDecision, true>;
      site: $ObjectMetadata.Link<SaltExtractionSite, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'logId';
    primaryKeyType: 'string';
    properties: {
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
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsVerified'
       */
      isVerified: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LogId'
       */
      logId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MethodUsed'
       */
      methodUsed: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OperatorBadge'
       */
      operatorBadge: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ShiftDate'
       */
      shiftDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SiteId'
       */
      siteId: $PropertyDef<'string', 'nullable', 'single'>;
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
      /**
       *   property status: active
       *
       *   display name: 'YieldTonnes'
       */
      yieldTonnes: $PropertyDef<'double', 'nullable', 'single'>;
    };
    rid: 'ri.ProductionLog';
    status: 'ACTIVE';
    titleProperty: 'logId';
    type: 'object';
    visibility: undefined;
  };
}

export const ProductionLog = {
  type: 'object',
  apiName: 'ProductionLog',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'logId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ProductionLog',
  },
} satisfies ProductionLog & { internalDoNotUseMetadata: { rid: string } } as ProductionLog;
