export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-0893" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-089-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.saltextractionoperationscoordination" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic0893" as const;
export const ONTOLOGY_DISPLAY_NAME = "SaltOps ISIC-0893" as const;
export const ONTOLOGY_SUMMARY = "Governed back-office ontology for ISIC Rev.4 0893 salt-extraction sites, coordinating production logging, maintenance, safety, and shipment across rock-salt and solution-mining methods." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/salt-extraction-operations-coordination-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "SaltExtractionSite": "siteId",
  "ProductionLog": "logId",
  "MaintenanceOrder": "orderId",
  "SafetyConcern": "concernId",
  "ShipmentOrder": "shipmentId",
  "GovernanceDecision": "decisionId"
} as const;
export const ACTION_BINDINGS = {
  "log-production-yield": {
    "objectType": "ProductionLog",
    "primaryKey": "logId"
  },
  "flag-safety-concern": {
    "objectType": "SafetyConcern",
    "primaryKey": "concernId"
  },
  "approve-governance-decision": {
    "objectType": "GovernanceDecision",
    "primaryKey": "decisionId"
  },
  "dispatch-shipment-order": {
    "objectType": "ShipmentOrder",
    "primaryKey": "shipmentId"
  },
  "complete-maintenance-order": {
    "objectType": "MaintenanceOrder",
    "primaryKey": "orderId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
