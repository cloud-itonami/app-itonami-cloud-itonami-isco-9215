import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isco-9215 under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objForestrySite = defineObject({
  apiName: "ForestrySite",
  displayName: "Forestry Site",
  pluralDisplayName: "Forestry Sites",
  description: "A physical forestry work site where crews are scheduled and logistics are coordinated.",
  primaryKeyPropertyApiName: "siteId",
  titlePropertyApiName: "siteId",
  implementsInterfaces: interfaceMapping,
  properties: {
    siteId: str(),
    siteName: str(),
    regionCode: str(),
    terrainHazardLevel: int(),
    lastInspection: ts(),
    isActive: bool(),
    decisionId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCrewRecord = defineObject({
  apiName: "CrewRecord",
  displayName: "Crew Record",
  pluralDisplayName: "Crew Records",
  description: "A record of a forestry labour crew assigned to a site, including personnel and scheduling data.",
  primaryKeyPropertyApiName: "crewId",
  titlePropertyApiName: "crewId",
  implementsInterfaces: interfaceMapping,
  properties: {
    crewId: str(),
    crewName: str(),
    headcount: int(),
    certificationLevel: str(),
    shiftStart: ts(),
    shiftEnd: ts(),
    siteId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSupplyOrder = defineObject({
  apiName: "SupplyOrder",
  displayName: "Supply Order",
  pluralDisplayName: "Supply Orders",
  description: "A logistics order for materials and equipment needed at a forestry site.",
  primaryKeyPropertyApiName: "orderId",
  titlePropertyApiName: "orderId",
  implementsInterfaces: interfaceMapping,
  properties: {
    orderId: str(),
    itemDescription: str(),
    quantity: int(),
    unitCost: dbl(),
    estimatedDelivery: ts(),
    isFulfilled: bool(),
    siteId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernorDecision = defineObject({
  apiName: "GovernorDecision",
  displayName: "Governor Decision",
  pluralDisplayName: "Governor Decisions",
  description: "A decision record produced by the ForestrySiteGovernor under the itonami actor pattern.",
  primaryKeyPropertyApiName: "decisionId",
  titlePropertyApiName: "decisionId",
  implementsInterfaces: interfaceMapping,
  properties: {
    decisionId: str(),
    decisionState: str(),
    governorRationale: str(),
    requiresApproval: bool(),
    decidedAt: ts(),
    escalationLevel: int(),
    runId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objActorRun = defineObject({
  apiName: "ActorRun",
  displayName: "Actor Run",
  pluralDisplayName: "Actor Runs",
  description: "A single execution of the ForestrySiteActor state graph (intake → advise → govern → decide → commit).",
  primaryKeyPropertyApiName: "runId",
  titlePropertyApiName: "runId",
  implementsInterfaces: interfaceMapping,
  properties: {
    runId: str(),
    currentState: str(),
    startedAt: ts(),
    completedAt: ts(),
    isOk: bool(),
    retryCount: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSafetyAuditEntry = defineObject({
  apiName: "SafetyAuditEntry",
  displayName: "Safety Audit Entry",
  pluralDisplayName: "Safety Audit Entrys",
  description: "An immutable audit ledger entry recording safety observations or incidents at a forestry site.",
  primaryKeyPropertyApiName: "auditId",
  titlePropertyApiName: "auditId",
  implementsInterfaces: interfaceMapping,
  properties: {
    auditId: str(),
    observationType: str(),
    severity: int(),
    reportedBy: str(),
    reportedAt: ts(),
    isResolved: bool(),
    crewId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkSiteHasCrew = defineLink({
  apiName: "siteHasCrew",
  one: {
    object: objForestrySite,
    metadata: {
      apiName: "crewRecords",
      displayName: "crewRecords",
      pluralDisplayName: "crewRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCrewRecord,
    metadata: {
      apiName: "siteRecord",
      displayName: "siteRecord",
      pluralDisplayName: "siteRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "siteId",
});

export const linkSiteHasSupplyOrder = defineLink({
  apiName: "siteHasSupplyOrder",
  one: {
    object: objForestrySite,
    metadata: {
      apiName: "supplyOrders",
      displayName: "supplyOrders",
      pluralDisplayName: "supplyOrders",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSupplyOrder,
    metadata: {
      apiName: "siteRecord",
      displayName: "siteRecord",
      pluralDisplayName: "siteRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "siteId",
});

export const linkActorRunProducedDecision = defineLink({
  apiName: "actorRunProducedDecision",
  one: {
    object: objActorRun,
    metadata: {
      apiName: "decisions",
      displayName: "decisions",
      pluralDisplayName: "decisions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovernorDecision,
    metadata: {
      apiName: "actorRun",
      displayName: "actorRun",
      pluralDisplayName: "actorRun",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "runId",
});

export const linkCrewRecordHasAuditEntry = defineLink({
  apiName: "crewRecordHasAuditEntry",
  one: {
    object: objCrewRecord,
    metadata: {
      apiName: "auditEntries",
      displayName: "auditEntries",
      pluralDisplayName: "auditEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSafetyAuditEntry,
    metadata: {
      apiName: "crewRecord",
      displayName: "crewRecord",
      pluralDisplayName: "crewRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "crewId",
});

export const linkGovernorDecisionLinkedToSite = defineLink({
  apiName: "governorDecisionLinkedToSite",
  one: {
    object: objGovernorDecision,
    metadata: {
      apiName: "siteRecords",
      displayName: "siteRecords",
      pluralDisplayName: "siteRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objForestrySite,
    metadata: {
      apiName: "governorDecision",
      displayName: "governorDecision",
      pluralDisplayName: "governorDecision",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "decisionId",
});

export const actionAssignCrewToSite = defineCreateObjectAction({
  objectType: objCrewRecord,
  apiName: "assign-crew-to-site",
  displayName: "Assign Crew to Site",
  description: "Assigns a crew record to a forestry site for scheduling and logistics coordination.",
  status: "active",
  parameterConfiguration: {
    crewId: reqStr(),
    crewName: reqStr(),
    headcount: reqInt(),
    certificationLevel: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCreateSupplyOrder = defineCreateObjectAction({
  objectType: objSupplyOrder,
  apiName: "create-supply-order",
  displayName: "Create Supply Order",
  description: "Creates a new supply order for materials or equipment needed at a forestry site.",
  status: "active",
  parameterConfiguration: {
    orderId: reqStr(),
    itemDescription: reqStr(),
    quantity: reqInt(),
    unitCost: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionInitiateActorRun = defineCreateObjectAction({
  objectType: objActorRun,
  apiName: "initiate-actor-run",
  displayName: "Initiate Actor Run",
  description: "Initiates a new ForestrySiteActor state-graph run (intake → advise → govern → decide → commit).",
  status: "active",
  parameterConfiguration: {
    runId: reqStr(),
    currentState: reqStr(),
    startedAt: reqTs(),
    completedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordSafetyObservation = defineCreateObjectAction({
  objectType: objSafetyAuditEntry,
  apiName: "record-safety-observation",
  displayName: "Record Safety Observation",
  description: "Records a safety observation or incident into the immutable audit ledger.",
  status: "active",
  parameterConfiguration: {
    auditId: reqStr(),
    observationType: reqStr(),
    severity: reqInt(),
    reportedBy: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApproveGovernorDecision = defineCreateObjectAction({
  objectType: objGovernorDecision,
  apiName: "approve-governor-decision",
  displayName: "Approve Governor Decision",
  description: "Approves a governor decision that requires human-in-the-loop sign-off before commit.",
  status: "active",
  parameterConfiguration: {
    decisionId: reqStr(),
    decisionState: reqStr(),
    governorRationale: reqStr(),
    requiresApproval: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
