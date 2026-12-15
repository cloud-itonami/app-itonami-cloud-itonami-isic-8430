export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-8430" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-843-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.compulsorysocialsecurityadministration" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic8430" as const;
export const ONTOLOGY_DISPLAY_NAME = "ISIC 8430 Social Security Administration Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governor-gated ontology for administrative intake, document verification, payment logging, and appeal processing in a compulsory social security office." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/compulsory-social-security-administration-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ClaimantRecord": "claimantId",
  "BenefitsApplication": "applicationId",
  "EligibilityChecklist": "checklistId",
  "PaymentRecord": "paymentId",
  "AppealIntake": "appealId",
  "AuditTrailEntry": "entryId"
} as const;
export const ACTION_BINDINGS = {
  "register-claimant": {
    "objectType": "ClaimantRecord",
    "primaryKey": "claimantId"
  },
  "submit-benefits-application": {
    "objectType": "BenefitsApplication",
    "primaryKey": "applicationId"
  },
  "complete-eligibility-checklist": {
    "objectType": "EligibilityChecklist",
    "primaryKey": "checklistId"
  },
  "log-payment-disbursement": {
    "objectType": "PaymentRecord",
    "primaryKey": "paymentId"
  },
  "acknowledge-appeal": {
    "objectType": "AppealIntake",
    "primaryKey": "appealId"
  },
  "append-audit-entry": {
    "objectType": "AuditTrailEntry",
    "primaryKey": "entryId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
