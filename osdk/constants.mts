export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-iso3166-wsm" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-iso3166--v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.samoamarketentrycompliance" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIso3166Wsm" as const;
export const ONTOLOGY_DISPLAY_NAME = "Samoa Market-Entry & Procurement Compliance Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for Samoa's public-sector market-entry compliance covering Government Tenders Board procurement authority, MCIL business registration, and the multi-tier statutory approval pipeline." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/samoa-market-entry-compliance-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ProcurementAuthorityTier": "entityId",
  "MarketEntryApplication": "entityId",
  "StatutoryInstrument": "entityId",
  "ComplianceGovernorDecision": "entityId",
  "AuditLedgerEntry": "entityId",
  "BusinessLicenceRecord": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "submit-market-entry-application": {
    "objectType": "MarketEntryApplication",
    "primaryKey": "entityId"
  },
  "advance-application-phase": {
    "objectType": "MarketEntryApplication",
    "primaryKey": "entityId"
  },
  "issue-governor-decision": {
    "objectType": "ComplianceGovernorDecision",
    "primaryKey": "entityId"
  },
  "register-statutory-instrument": {
    "objectType": "StatutoryInstrument",
    "primaryKey": "entityId"
  },
  "renew-business-licence": {
    "objectType": "BusinessLicenceRecord",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
