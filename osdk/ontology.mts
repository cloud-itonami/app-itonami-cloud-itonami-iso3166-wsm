import {
  defineCreateObjectAction,
  defineLink,
  defineObject,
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

// Governance shell: west-manifest gov/DomainGovernedArtifact from ./governance-core.mts (codex:awai-network-oac-wave4),
// instead of a per-repository copy.
import {
  domainGovernedArtifact,
  governedInterfaceMapping,
  sptEgressPermitted,
  sptExecutionMode,
  sptGovernanceStatus,
  sptValidationDigest,
} from "./governance-core.mts";

export { domainGovernedArtifact, sptEgressPermitted, sptExecutionMode, sptGovernanceStatus, sptValidationDigest };

const interfaceMapping = governedInterfaceMapping;

export const objProcurementAuthorityTier = defineObject({
  apiName: "ProcurementAuthorityTier",
  displayName: "Procurement Authority Tier",
  pluralDisplayName: "Procurement Authority Tiers",
  description: "A tier in the multi-tier procurement-authority ladder defined by Ministry of Finance Treasury Instructions Section 6 Part K and B4 Schedule under the Public Finance Management Act",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    tierCode: str(),
    thresholdAmount: dbl(),
    approvingBody: str(),
    statutoryBasis: str(),
    isActive: bool(),
    lastAmended: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMarketEntryApplication = defineObject({
  apiName: "MarketEntryApplication",
  displayName: "Market-Entry Application",
  pluralDisplayName: "Market-Entry Applications",
  description: "A single application submitted by an entity seeking to operate in the Samoan market, tracked through the langgraph-clj StateGraph pipeline.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    applicationId: str(),
    applicantName: str(),
    registrationNumber: str(),
    submissionDate: ts(),
    currentPhase: str(),
    isForeignInvestment: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objStatutoryInstrument = defineObject({
  apiName: "StatutoryInstrument",
  displayName: "Statutory Instrument",
  pluralDisplayName: "Statutory Instruments",
  description: "A legal instrument (Act, Regulation, or Treasury Instruction) that forms part of the grounded Samoa dossier used by the compliance governor.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    instrumentId: str(),
    instrumentType: str(),
    title: str(),
    sectionReference: str(),
    effectiveDate: ts(),
    isAmended: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objComplianceGovernorDecision = defineObject({
  apiName: "ComplianceGovernorDecision",
  displayName: "Compliance Governor Decision",
  pluralDisplayName: "Compliance Governor Decisions",
  description: "An immutable decision record produced by the Market-Entry Compliance Governor, sealed behind the independent governor contract.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    decisionId: str(),
    decisionOutcome: str(),
    governorVersion: str(),
    rationale: str(),
    decisionTimestamp: ts(),
    requiresEscalation: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditLedgerEntry = defineObject({
  apiName: "AuditLedgerEntry",
  displayName: "Audit Ledger Entry",
  pluralDisplayName: "Audit Ledger Entrys",
  description: "An append-only entry in the DatomicStore-backed audit ledger recording state transitions and governor interactions.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    entryId: str(),
    eventType: str(),
    payloadHash: str(),
    recordedAt: ts(),
    actorId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objBusinessLicenceRecord = defineObject({
  apiName: "BusinessLicenceRecord",
  displayName: "Business Licence Record",
  pluralDisplayName: "Business Licence Records",
  description: "A business licence, TIN, or VAGST registration issued by the Ministry of Customs and Revenue.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    licenceId: str(),
    licenceType: str(),
    issuingAuthority: str(),
    expiryDate: ts(),
    isRenewable: bool(),
    linkedApplicationId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkApplicationHasAuthorityTier = defineLink({
  apiName: "applicationHasAuthorityTier",
  one: {
    object: objMarketEntryApplication,
    metadata: {
      apiName: "authorityTiers",
      displayName: "authorityTiers",
      pluralDisplayName: "authorityTiers",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProcurementAuthorityTier,
    metadata: {
      apiName: "applications",
      displayName: "applications",
      pluralDisplayName: "applications",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkApplicationHasGovernorDecision = defineLink({
  apiName: "applicationHasGovernorDecision",
  one: {
    object: objMarketEntryApplication,
    metadata: {
      apiName: "governorDecisions",
      displayName: "governorDecisions",
      pluralDisplayName: "governorDecisions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objComplianceGovernorDecision,
    metadata: {
      apiName: "application",
      displayName: "application",
      pluralDisplayName: "application",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGovernorDecisionCitesInstrument = defineLink({
  apiName: "governorDecisionCitesInstrument",
  one: {
    object: objComplianceGovernorDecision,
    metadata: {
      apiName: "citedInstruments",
      displayName: "citedInstruments",
      pluralDisplayName: "citedInstruments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objStatutoryInstrument,
    metadata: {
      apiName: "decisions",
      displayName: "decisions",
      pluralDisplayName: "decisions",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkApplicationHasAuditEntries = defineLink({
  apiName: "applicationHasAuditEntries",
  one: {
    object: objMarketEntryApplication,
    metadata: {
      apiName: "auditEntries",
      displayName: "auditEntries",
      pluralDisplayName: "auditEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "application",
      displayName: "application",
      pluralDisplayName: "application",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkApplicationHasLicenceRecord = defineLink({
  apiName: "applicationHasLicenceRecord",
  one: {
    object: objMarketEntryApplication,
    metadata: {
      apiName: "licenceRecords",
      displayName: "licenceRecords",
      pluralDisplayName: "licenceRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBusinessLicenceRecord,
    metadata: {
      apiName: "application",
      displayName: "application",
      pluralDisplayName: "application",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionSubmitMarketEntryApplication = defineCreateObjectAction({
  objectType: objMarketEntryApplication,
  apiName: "submit-market-entry-application",
  displayName: "Submit Market-Entry Application",
  description: "Creates a new market-entry application and initiates the langgraph-clj StateGraph pipeline for compliance assessment.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    applicationId: reqStr(),
    applicantName: reqStr(),
    registrationNumber: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAdvanceApplicationPhase = defineCreateObjectAction({
  objectType: objMarketEntryApplication,
  apiName: "advance-application-phase",
  displayName: "Advance Application Phase",
  description: "Transitions the application to the next phase in the StateGraph pipeline, recording the transition in the audit ledger.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    applicationId: reqStr(),
    applicantName: reqStr(),
    registrationNumber: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionIssueGovernorDecision = defineCreateObjectAction({
  objectType: objComplianceGovernorDecision,
  apiName: "issue-governor-decision",
  displayName: "Issue Governor Decision",
  description: "Produces an immutable compliance decision from the Market-Entry Compliance Governor, sealed behind the independent governor contract.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    decisionId: reqStr(),
    decisionOutcome: reqStr(),
    governorVersion: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterStatutoryInstrument = defineCreateObjectAction({
  objectType: objStatutoryInstrument,
  apiName: "register-statutory-instrument",
  displayName: "Register Statutory Instrument",
  description: "Registers a new or amended statutory instrument into the grounded Samoa dossier used by the compliance governor.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    instrumentId: reqStr(),
    instrumentType: reqStr(),
    title: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRenewBusinessLicence = defineCreateObjectAction({
  objectType: objBusinessLicenceRecord,
  apiName: "renew-business-licence",
  displayName: "Renew Business Licence",
  description: "Initiates renewal of an expiring business licence, TIN, or VAGST registration with the Ministry of Customs and Revenue.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    licenceId: reqStr(),
    licenceType: reqStr(),
    issuingAuthority: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
