import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace initiateActorRun {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    completedAt: {
      displayName: 'CompletedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    currentState: {
      displayName: 'CurrentState';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    isOk: {
      displayName: 'IsOk';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    retryCount: {
      displayName: 'RetryCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    runId: {
      displayName: 'RunId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    startedAt: {
      displayName: 'StartedAt';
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
   * Initiates a new ForestrySiteActor state-graph run (intake → advise → govern → decide → commit).
   */
  export interface Params {
    readonly completedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly currentState: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isOk?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly retryCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly runId: ActionParam.PrimitiveType<'string'>;

    readonly startedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Initiates a new ForestrySiteActor state-graph run (intake → advise → govern → decide → commit).
     */
    applyAction<OP extends ApplyActionOptions>(
      args: initiateActorRun.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<initiateActorRun.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Initiates a new ForestrySiteActor state-graph run (intake → advise → govern → decide → commit).
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} completedAt
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} currentState
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isOk]
 * @param {ActionParam.PrimitiveType<"integer">} [retryCount]
 * @param {ActionParam.PrimitiveType<"string">} runId
 * @param {ActionParam.PrimitiveType<"timestamp">} startedAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface initiateActorRun extends ActionDefinition<initiateActorRun.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'initiateActorRun';
    description: 'Initiates a new ForestrySiteActor state-graph run (intake → advise → govern → decide → commit).';
    displayName: 'Initiate Actor Run';
    modifiedEntities: {
      ActorRun: {
        created: true;
        modified: false;
      };
    };
    parameters: initiateActorRun.ParamsDefinition;
    rid: 'ri.action.initiate-actor-run';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'initiate-actor-run';

    signatures: initiateActorRun.Signatures;
  };
  apiName: 'initiateActorRun';
  type: 'action';
  unsanitizedApiName: 'initiate-actor-run';
  osdkMetadata: typeof $osdkMetadata;
}

export const initiateActorRun: initiateActorRun = {
  apiName: 'initiateActorRun',
  type: 'action',
  unsanitizedApiName: 'initiate-actor-run',
  osdkMetadata: $osdkMetadata,
};
