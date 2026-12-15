import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { ProductionRun } from './ProductionRun.js';
import type { EquipmentSupplyOrder } from './EquipmentSupplyOrder.js';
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

export namespace CrewShift {
  export type PropertyKeys =
    | 'assignedOperatorCount'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'isConfirmed'
    | 'runId'
    | 'shiftDate'
    | 'shiftEnd'
    | 'shiftId'
    | 'shiftStart'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly parentRun: $SingleLinkAccessor<ProductionRun>;
    readonly supplyOrders: EquipmentSupplyOrder.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AssignedOperatorCount'
     */
    readonly assignedOperatorCount: $PropType['integer'] | undefined;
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
     *   display name: 'IsConfirmed'
     */
    readonly isConfirmed: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RunId'
     */
    readonly runId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ShiftDate'
     */
    readonly shiftDate: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ShiftEnd'
     */
    readonly shiftEnd: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ShiftId'
     */
    readonly shiftId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ShiftStart'
     */
    readonly shiftStart: $PropType['timestamp'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<CrewShift, CrewShift.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CrewShift.Props = keyof CrewShift.Props,
  > = $Osdk.Instance<CrewShift, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CrewShift.Props = keyof CrewShift.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface CrewShift extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'CrewShift';
  primaryKeyApiName: 'shiftId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: CrewShift.ObjectSet;
    props: CrewShift.Props;
    linksType: CrewShift.Links;
    strictProps: CrewShift.StrictProps;
    requiredProps: 'shiftId';
    apiName: 'CrewShift';
    description: 'A scheduled crew shift assignment for plant operators within a production cycle.';
    displayName: 'Crew Shift';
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
      parentRun: $ObjectMetadata.Link<ProductionRun, false>;
      supplyOrders: $ObjectMetadata.Link<EquipmentSupplyOrder, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'shiftId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AssignedOperatorCount'
       */
      assignedOperatorCount: $PropertyDef<'integer', 'nullable', 'single'>;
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
       *   display name: 'IsConfirmed'
       */
      isConfirmed: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RunId'
       */
      runId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ShiftDate'
       */
      shiftDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ShiftEnd'
       */
      shiftEnd: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ShiftId'
       */
      shiftId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ShiftStart'
       */
      shiftStart: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
    rid: 'ri.CrewShift';
    status: 'ACTIVE';
    titleProperty: 'shiftId';
    type: 'object';
    visibility: undefined;
  };
}

export const CrewShift = {
  type: 'object',
  apiName: 'CrewShift',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'shiftId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.CrewShift',
  },
} satisfies CrewShift & { internalDoNotUseMetadata: { rid: string } } as CrewShift;
