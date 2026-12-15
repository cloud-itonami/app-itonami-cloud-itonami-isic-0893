import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace logProductionYield {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    isVerified: {
      displayName: 'IsVerified';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    logId: {
      displayName: 'LogId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    methodUsed: {
      displayName: 'MethodUsed';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    operatorBadge: {
      displayName: 'OperatorBadge';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    shiftDate: {
      displayName: 'ShiftDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    siteId: {
      displayName: 'SiteId';
      multiplicity: false;
      nullable: true;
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
    yieldTonnes: {
      displayName: 'YieldTonnes';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
  };

  /**
   * Record a new production log entry for a shift at an extraction site, capturing yield tonnage and operator badge.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isVerified?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly logId: ActionParam.PrimitiveType<'string'>;

    readonly methodUsed: ActionParam.PrimitiveType<'string'>;

    readonly operatorBadge?: ActionParam.PrimitiveType<'string'> | null;

    readonly shiftDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly siteId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly yieldTonnes: ActionParam.PrimitiveType<'double'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Record a new production log entry for a shift at an extraction site, capturing yield tonnage and operator badge.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: logProductionYield.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<logProductionYield.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Record a new production log entry for a shift at an extraction site, capturing yield tonnage and operator badge.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isVerified]
 * @param {ActionParam.PrimitiveType<"string">} logId
 * @param {ActionParam.PrimitiveType<"string">} methodUsed
 * @param {ActionParam.PrimitiveType<"string">} [operatorBadge]
 * @param {ActionParam.PrimitiveType<"timestamp">} shiftDate
 * @param {ActionParam.PrimitiveType<"string">} [siteId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"double">} yieldTonnes
 */
export interface logProductionYield extends ActionDefinition<logProductionYield.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'logProductionYield';
    description: 'Record a new production log entry for a shift at an extraction site, capturing yield tonnage and operator badge.';
    displayName: 'Log Production Yield';
    modifiedEntities: {
      ProductionLog: {
        created: true;
        modified: false;
      };
    };
    parameters: logProductionYield.ParamsDefinition;
    rid: 'ri.action.log-production-yield';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'log-production-yield';

    signatures: logProductionYield.Signatures;
  };
  apiName: 'logProductionYield';
  type: 'action';
  unsanitizedApiName: 'log-production-yield';
  osdkMetadata: typeof $osdkMetadata;
}

export const logProductionYield: logProductionYield = {
  apiName: 'logProductionYield',
  type: 'action',
  unsanitizedApiName: 'log-production-yield',
  osdkMetadata: $osdkMetadata,
};
