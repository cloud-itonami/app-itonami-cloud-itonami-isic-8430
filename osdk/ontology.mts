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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-8430 under ADR-2608130100 and ADR-0093.",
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

export const objClaimantRecord = defineObject({
  apiName: "ClaimantRecord",
  displayName: "Claimant Record",
  pluralDisplayName: "Claimant Records",
  description: "Registered individual or entity seeking social security benefits under ISIC Rev.5 8430.",
  primaryKeyPropertyApiName: "claimantId",
  titlePropertyApiName: "claimantId",
  implementsInterfaces: interfaceMapping,
  properties: {
    claimantId: str(),
    legalName: str(),
    registrationDate: ts(),
    verificationStatus: str(),
    isEligibleForChecklist: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objBenefitsApplication = defineObject({
  apiName: "BenefitsApplication",
  displayName: "Benefits Application",
  pluralDisplayName: "Benefits Applications",
  description: "Intake record for a benefits claim submitted by a claimant, including document collection status.",
  primaryKeyPropertyApiName: "applicationId",
  titlePropertyApiName: "applicationId",
  implementsInterfaces: interfaceMapping,
  properties: {
    applicationId: str(),
    claimantId: str(),
    submissionDate: ts(),
    documentCount: int(),
    intakeComplete: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objEligibilityChecklist = defineObject({
  apiName: "EligibilityChecklist",
  displayName: "Eligibility Checklist",
  pluralDisplayName: "Eligibility Checklists",
  description: "Documentation-only eligibility checklist completed by the administrative robot; not a determination.",
  primaryKeyPropertyApiName: "checklistId",
  titlePropertyApiName: "checklistId",
  implementsInterfaces: interfaceMapping,
  properties: {
    checklistId: str(),
    applicationId: str(),
    itemsCompleted: int(),
    itemsTotal: int(),
    lastUpdated: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPaymentRecord = defineObject({
  apiName: "PaymentRecord",
  displayName: "Payment Record",
  pluralDisplayName: "Payment Records",
  description: "Logged payment transaction associated with an approved benefits application.",
  primaryKeyPropertyApiName: "paymentId",
  titlePropertyApiName: "paymentId",
  implementsInterfaces: interfaceMapping,
  properties: {
    paymentId: str(),
    applicationId: str(),
    amount: dbl(),
    disbursementDate: ts(),
    isReversed: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAppealIntake = defineObject({
  apiName: "AppealIntake",
  displayName: "Appeal Intake",
  pluralDisplayName: "Appeal Intakes",
  description: "Record of a grievance or appeal filed by a claimant against an administrative outcome.",
  primaryKeyPropertyApiName: "appealId",
  titlePropertyApiName: "appealId",
  implementsInterfaces: interfaceMapping,
  properties: {
    appealId: str(),
    claimantId: str(),
    filingDate: ts(),
    grievanceCategory: str(),
    isAcknowledged: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditTrailEntry = defineObject({
  apiName: "AuditTrailEntry",
  displayName: "Audit Trail Entry",
  pluralDisplayName: "Audit Trail Entrys",
  description: "Immutable log entry capturing an administrative action performed by the governor-gated actor.",
  primaryKeyPropertyApiName: "entryId",
  titlePropertyApiName: "entryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entryId: str(),
    actorId: str(),
    actionTimestamp: ts(),
    actionType: str(),
    isTamperEvident: bool(),
    applicationId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkClaimantSubmittedApplications = defineLink({
  apiName: "claimantSubmittedApplications",
  one: {
    object: objClaimantRecord,
    metadata: {
      apiName: "submittedApplications",
      displayName: "submittedApplications",
      pluralDisplayName: "submittedApplications",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBenefitsApplication,
    metadata: {
      apiName: "claimant",
      displayName: "claimant",
      pluralDisplayName: "claimant",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "claimantId",
});

export const linkApplicationHasChecklist = defineLink({
  apiName: "applicationHasChecklist",
  one: {
    object: objBenefitsApplication,
    metadata: {
      apiName: "checklists",
      displayName: "checklists",
      pluralDisplayName: "checklists",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEligibilityChecklist,
    metadata: {
      apiName: "application",
      displayName: "application",
      pluralDisplayName: "application",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "applicationId",
});

export const linkApplicationGeneratedPayment = defineLink({
  apiName: "applicationGeneratedPayment",
  one: {
    object: objBenefitsApplication,
    metadata: {
      apiName: "payments",
      displayName: "payments",
      pluralDisplayName: "payments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPaymentRecord,
    metadata: {
      apiName: "application",
      displayName: "application",
      pluralDisplayName: "application",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "applicationId",
});

export const linkClaimantFiledAppeals = defineLink({
  apiName: "claimantFiledAppeals",
  one: {
    object: objClaimantRecord,
    metadata: {
      apiName: "filedAppeals",
      displayName: "filedAppeals",
      pluralDisplayName: "filedAppeals",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAppealIntake,
    metadata: {
      apiName: "claimant",
      displayName: "claimant",
      pluralDisplayName: "claimant",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "claimantId",
});

export const linkActionProducedAuditEntry = defineLink({
  apiName: "actionProducedAuditEntry",
  one: {
    object: objBenefitsApplication,
    metadata: {
      apiName: "auditEntries",
      displayName: "auditEntries",
      pluralDisplayName: "auditEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAuditTrailEntry,
    metadata: {
      apiName: "sourceApplication",
      displayName: "sourceApplication",
      pluralDisplayName: "sourceApplication",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "applicationId",
});

export const actionRegisterClaimant = defineCreateObjectAction({
  objectType: objClaimantRecord,
  apiName: "register-claimant",
  displayName: "Register Claimant",
  description: "Creates a new claimant record and initiates identity verification workflow.",
  status: "active",
  parameterConfiguration: {
    claimantId: reqStr(),
    legalName: reqStr(),
    registrationDate: reqTs(),
    verificationStatus: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSubmitBenefitsApplication = defineCreateObjectAction({
  objectType: objBenefitsApplication,
  apiName: "submit-benefits-application",
  displayName: "Submit Benefits Application",
  description: "Intakes a new benefits application and triggers document collection checklist.",
  status: "active",
  parameterConfiguration: {
    applicationId: reqStr(),
    claimantId: reqStr(),
    submissionDate: reqTs(),
    documentCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCompleteEligibilityChecklist = defineCreateObjectAction({
  objectType: objEligibilityChecklist,
  apiName: "complete-eligibility-checklist",
  displayName: "Complete Eligibility Checklist",
  description: "Marks checklist items as complete based on received documentation; does not determine eligibility.",
  status: "active",
  parameterConfiguration: {
    checklistId: reqStr(),
    applicationId: reqStr(),
    itemsCompleted: reqInt(),
    itemsTotal: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionLogPaymentDisbursement = defineCreateObjectAction({
  objectType: objPaymentRecord,
  apiName: "log-payment-disbursement",
  displayName: "Log Payment Disbursement",
  description: "Records a payment transaction against an application for audit and tracking purposes.",
  status: "active",
  parameterConfiguration: {
    paymentId: reqStr(),
    applicationId: reqStr(),
    amount: reqDbl(),
    disbursementDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAcknowledgeAppeal = defineCreateObjectAction({
  objectType: objAppealIntake,
  apiName: "acknowledge-appeal",
  displayName: "Acknowledge Appeal",
  description: "Formally acknowledges receipt of an appeal and routes it to the governor review queue.",
  status: "active",
  parameterConfiguration: {
    appealId: reqStr(),
    claimantId: reqStr(),
    filingDate: reqTs(),
    grievanceCategory: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAppendAuditEntry = defineCreateObjectAction({
  objectType: objAuditTrailEntry,
  apiName: "append-audit-entry",
  displayName: "Append Audit Entry",
  description: "Appends a tamper-evident entry to the audit trail for any governed administrative action.",
  status: "active",
  parameterConfiguration: {
    entryId: reqStr(),
    actorId: reqStr(),
    actionTimestamp: reqTs(),
    actionType: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
