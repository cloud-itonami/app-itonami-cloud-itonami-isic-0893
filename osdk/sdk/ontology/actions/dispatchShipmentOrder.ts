import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace dispatchShipmentOrder {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    carrierName: {
      displayName: 'CarrierName';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    destinationCode: {
      displayName: 'DestinationCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    dispatchDate: {
      displayName: 'DispatchDate';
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
    isDelivered: {
      displayName: 'IsDelivered';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    quantityTonnes: {
      displayName: 'QuantityTonnes';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    shipmentId: {
      displayName: 'ShipmentId';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
  };

  /**
   * Create or update a shipment order with destination, quantity, carrier, and dispatch date.
   */
  export interface Params {
    readonly carrierName?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly destinationCode: ActionParam.PrimitiveType<'string'>;

    readonly dispatchDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isDelivered?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly quantityTonnes: ActionParam.PrimitiveType<'double'>;

    readonly shipmentId: ActionParam.PrimitiveType<'string'>;

    readonly siteId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Create or update a shipment order with destination, quantity, carrier, and dispatch date.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: dispatchShipmentOrder.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<dispatchShipmentOrder.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Create or update a shipment order with destination, quantity, carrier, and dispatch date.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [carrierName]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} destinationCode
 * @param {ActionParam.PrimitiveType<"timestamp">} dispatchDate
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isDelivered]
 * @param {ActionParam.PrimitiveType<"double">} quantityTonnes
 * @param {ActionParam.PrimitiveType<"string">} shipmentId
 * @param {ActionParam.PrimitiveType<"string">} [siteId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface dispatchShipmentOrder extends ActionDefinition<dispatchShipmentOrder.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'dispatchShipmentOrder';
    description: 'Create or update a shipment order with destination, quantity, carrier, and dispatch date.';
    displayName: 'Dispatch Shipment Order';
    modifiedEntities: {
      ShipmentOrder: {
        created: true;
        modified: false;
      };
    };
    parameters: dispatchShipmentOrder.ParamsDefinition;
    rid: 'ri.action.dispatch-shipment-order';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'dispatch-shipment-order';

    signatures: dispatchShipmentOrder.Signatures;
  };
  apiName: 'dispatchShipmentOrder';
  type: 'action';
  unsanitizedApiName: 'dispatch-shipment-order';
  osdkMetadata: typeof $osdkMetadata;
}

export const dispatchShipmentOrder: dispatchShipmentOrder = {
  apiName: 'dispatchShipmentOrder',
  type: 'action',
  unsanitizedApiName: 'dispatch-shipment-order',
  osdkMetadata: $osdkMetadata,
};
