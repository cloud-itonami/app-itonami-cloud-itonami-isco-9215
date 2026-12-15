export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-9215" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-921-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.forestrysiteschedulinglogistics" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco9215" as const;
export const ONTOLOGY_DISPLAY_NAME = "Forestry Site Scheduling & Logistics Coordination" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISCO-08 9215 Forestry Labourers: site scheduling, crew management, supply coordination, and governor-gated decision records under the itonami actor pattern." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/forestry-site-scheduling-logistics-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ForestrySite": "siteId",
  "CrewRecord": "crewId",
  "SupplyOrder": "orderId",
  "GovernorDecision": "decisionId",
  "ActorRun": "runId",
  "SafetyAuditEntry": "auditId"
} as const;
export const ACTION_BINDINGS = {
  "assign-crew-to-site": {
    "objectType": "CrewRecord",
    "primaryKey": "crewId"
  },
  "create-supply-order": {
    "objectType": "SupplyOrder",
    "primaryKey": "orderId"
  },
  "initiate-actor-run": {
    "objectType": "ActorRun",
    "primaryKey": "runId"
  },
  "record-safety-observation": {
    "objectType": "SafetyAuditEntry",
    "primaryKey": "auditId"
  },
  "approve-governor-decision": {
    "objectType": "GovernorDecision",
    "primaryKey": "decisionId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
