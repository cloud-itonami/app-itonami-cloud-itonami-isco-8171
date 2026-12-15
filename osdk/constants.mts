export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-8171" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-817-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.pulppapermakingplantschedulingcoordination" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco8171" as const;
export const ONTOLOGY_DISPLAY_NAME = "Pulp & Papermaking Plant Scheduling Coordination Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governor-gated ontology for ISCO-08 8171 (Pulp and Papermaking Plant Operators) covering production-run tracking, crew/shift scheduling, safety-concern flagging, and equipment supply order coordinatio" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/pulp-papermaking-plant-scheduling-coordination-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ProductionRun": "runId",
  "CrewShift": "shiftId",
  "SafetyConcern": "concernId",
  "EquipmentSupplyOrder": "orderId",
  "GovernorPolicy": "policyId",
  "AuditLedgerEntry": "entryId"
} as const;
export const ACTION_BINDINGS = {
  "create-production-run": {
    "objectType": "ProductionRun",
    "primaryKey": "runId"
  },
  "assign-crew-shift": {
    "objectType": "CrewShift",
    "primaryKey": "shiftId"
  },
  "flag-safety-concern": {
    "objectType": "SafetyConcern",
    "primaryKey": "concernId"
  },
  "place-supply-order": {
    "objectType": "EquipmentSupplyOrder",
    "primaryKey": "orderId"
  },
  "record-audit-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "entryId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
