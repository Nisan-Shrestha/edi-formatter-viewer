"use strict";
/**
 * X12 837 (005010X222A1 TR3) Schema
 * Defines segment structure and field mappings for Health Care Claim
 * THIS PASS covers header (BHT), hierarchical structure (HL), basic loops (2000A/B/C, 2010AA/AB/AC/BA/BB/CA),
 * and core claim/service lines (2300, 2400). Deeper loops (2310x, 2320, 2330x, 2410, 2420x, 2430, 2440) deferred.
 */
// HL level definitions and metadata
const hlLevels837 = {
    '20': { key: 'Loop2000A', segmentKey: 'HL_BillingProviderHierarchicalLevel', kind: 'Loop2000A' },
    '22': { key: 'Loop2000B', segmentKey: 'HL_SubscriberHierarchicalLevel', kind: 'Loop2000B' },
    '23': { key: 'Loop2000C', segmentKey: 'HL_PatientHierarchicalLevel', kind: 'Loop2000C' }
};
// NM1 entity-identifier codes mapped to field names and sub-loop metadata, keyed by HL kind or null for header
// Each entry carries the full set of field names for this context's sub-loop attachments
const nm1Contexts = {
    // Header context (no currentHL) - NM1*41 (Submitter) and NM1*40 (Receiver)
    'null': {
        '41': {
            loopKey: 'Loop1000A',
            wrapper: 'AllNM1',
            nm1Field: 'NM1_SubmitterName',
            perField: 'PER_SubmitterEDIContactInformation',
            perArray: true
        },
        '40': {
            loopKey: 'Loop1000B',
            wrapper: 'AllNM1',
            nm1Field: 'NM1_ReceiverName'
        }
    },
    // Loop2000A context (Billing Provider level)
    'Loop2000A': {
        '85': {
            loopKey: 'Loop2010AA',
            wrapper: 'AllNM1',
            nm1Field: 'NM1_BillingProviderName',
            n3Field: 'N3_BillingProviderAddress',
            n4Field: 'N4_BillingProviderCity_State_ZIPCode',
            perField: 'PER_BillingProviderContactInformation',
            perArray: true,
            refQualifiers: { 'EI': 'REF_BillingProviderTaxIdentification', 'SY': 'REF_BillingProviderUPIN_LicenseInformation' }
        },
        '87': {
            loopKey: 'Loop2010AB',
            wrapper: 'AllNM1',
            nm1Field: 'NM1_Pay_AddressName',
            n3Field: 'N3_Pay_ToAddress_ADDRESS',
            n4Field: 'N4_Pay_AddressCity_State_ZIPCode'
        },
        'PE': {
            loopKey: 'Loop2010AC',
            wrapper: 'AllNM1',
            nm1Field: 'NM1_Pay_ToPlanName',
            n3Field: 'N3_Pay_ToPlanAddress',
            n4Field: 'N4_Pay_ToPlanCity_State_ZIPCode',
            refQualifiers: { '2U': 'REF_Pay_ToPlanSecondaryIdentification', 'EI': 'REF_Pay_ToPlanTaxIdentificationNumber' }
        }
    },
    // Loop2000B context (Subscriber level)
    'Loop2000B': {
        'IL': {
            loopKey: 'Loop2010BA',
            wrapper: 'AllNM1',
            nm1Field: 'NM1_SubscriberName',
            n3Field: 'N3_SubscriberAddress',
            n4Field: 'N4_SubscriberCity_State_ZIPCode',
            dmgField: 'DMG_SubscriberDemographicInformation',
            refQualifiers: { '0F': 'REF_SubscriberSecondaryIdentification', 'Y4': 'REF_PropertyandCasualtyClaimNumber' }
        },
        'PR': {
            loopKey: 'Loop2010BB',
            wrapper: 'AllNM1',
            nm1Field: 'NM1_PayerName',
            n3Field: 'N3_PayerAddress',
            n4Field: 'N4_PayerCity_State_ZIPCode',
            refQualifiers: { '2U': 'REF_PayerSecondaryIdentification', '0B': 'REF_BillingProviderSecondaryIdentification' }
        }
    },
    // Loop2000C context (Patient level) - NOTE: Loop2010CA is NOT under AllNM1 wrapper
    'Loop2000C': {
        'QC': {
            loopKey: 'Loop2010CA',
            wrapper: null,
            nm1Field: 'NM1_PatientName',
            n3Field: 'N3_PatientAddress',
            n4Field: 'N4_PatientCity_State_ZIPCode',
            dmgField: 'DMG_PatientDemographicInformation',
            refQualifiers: { 'Y4': 'REF_PropertyandCasualtyClaimNumber', 'Y3': 'REF_PropertyandCasualtyPatientIdentifier' }
        }
    }
};
// DTP qualifier codes for claim-level date segments
const dtpClaimQualifiers = {
    '431': 'DTP_Date_OnsetofCurrentIllnessorSymptom',
    '454': 'DTP_Date_InitialTreatmentDate',
    '304': 'DTP_Date_LastSeenDate',
    '439': 'DTP_Date_Accident'
};
// DTP qualifier codes for service-line date segments
const dtpServiceQualifiers = {
    '472': 'DTP_Date_ServiceDate'
};
const X12_837_SCHEMA = {
    // Hierarchical structure segment
    'HL': {
        name: 'HierarchicalLevel',
        fields: [
            'HierarchicalIDNumber',
            'HierarchicalParentIDNumber',
            'HierarchicalLevelCode',
            'HierarchicalChildCode'
        ],
        keyPrefix: 'HL_'
    },
    // Beginning of Hierarchical Transaction
    'BHT': {
        name: 'BeginningOfHierarchicalTransaction',
        fields: [
            'HierarchicalStructureCode',
            'TransactionSetPurposeCode',
            'SubmitterTransactionIdentifier',
            'TransactionSetCreationDate',
            'TransactionSetCreationTime',
            'TransactionTypeCode'
        ],
        keyPrefix: 'BHT_BeginningOfHierarchicalTransaction'
    },
    // Date/Time information
    'DTP': {
        name: 'DateOrTime',
        fields: [
            'DateTimeQualifier',
            'DateTimePeriodFormatQualifier',
            'DateTimePeriod'
        ],
        keyPrefix: 'DTP_'
    },
    // Name segment - reuse 835's field structure
    'NM1': {
        name: 'IndividualOrOrganizationalName',
        fields: [
            'EntityIdentifierCode',
            'EntityTypeQualifier',
            'NameLastOrOrganizationName',
            'NameFirst',
            'NameMiddle',
            'NamePrefix',
            'NameSuffix',
            'IdentificationCodeQualifier',
            'IdentificationCode',
            'EntityRelationshipCode',
            'EntityIdentifierCode',
            'NameLastOrOrganizationName'
        ],
        keyPrefix: 'NM1_'
    },
    // Address segment - reuse 835's field structure
    'N3': {
        name: 'Address',
        fields: ['AddressInformation', 'AddressInformation']
    },
    // City/State/ZIP segment - reuse 835's field structure
    'N4': {
        name: 'CityStateZip',
        fields: [
            'CityName',
            'StateOrProvinceCode',
            'PostalCode',
            'CountryCode',
            'LocationQualifier',
            'LocationIdentifier',
            'CountrySubdivisionCode'
        ]
    },
    // Contact segment - reuse 835's field structure
    'PER': {
        name: 'Contact',
        fields: [
            'ContactFunctionCode',
            'Name',
            'CommunicationNumberQualifier',
            'CommunicationNumber',
            'CommunicationNumberQualifier',
            'CommunicationNumber',
            'CommunicationNumberQualifier',
            'CommunicationNumber',
            'ContactInquiryReference'
        ],
        keyPrefix: 'PER_'
    },
    // Reference segment - reuse 835's field structure
    'REF': {
        name: 'Reference',
        fields: [
            'ReferenceIdentificationQualifier',
            'ReferenceIdentification',
            'Description',
            'ReferenceIdentifier'
        ],
        keyPrefix: 'REF_'
    },
    // Provider Specialty Information
    'PRV': {
        name: 'ProviderSpecialtyInformation',
        fields: [
            'ProviderCode',
            'ReferenceIdentificationQualifier',
            'ProviderTaxonomyCode',
            'StateorProvinceCode',
            'ProviderSpecialtyInformation'
        ],
        composite: {
            4: {
                subFields: [
                    'ProviderSpecialtyCode',
                    'AgencyQualifierCode',
                    'YesNoConditionorResponseCode'
                ]
            }
        },
        keyPrefix: 'PRV_BillingProviderSpecialtyInformation'
    },
    // Subscriber Information
    'SBR': {
        name: 'SubscriberInformation',
        fields: [
            'PayerResponsibilitySequenceNumberCode',
            'IndividualRelationshipCode',
            'InsuredGrouporPolicyNumber',
            'OtherInsuredGroupName',
            'InsuranceTypeCode',
            'CoordinationofBenefitsCode',
            'YesNoConditionorResponseCode',
            'EmploymentStatusCode',
            'ClaimFilingIndicatorCode'
        ],
        keyPrefix: 'SBR_SubscriberInformation'
    },
    // Patient Information
    'PAT': {
        name: 'PatientInformation',
        fields: [
            'IndividualRelationshipCode',
            'PatientLocationCode',
            'EmploymentStatusCode',
            'StudentStatusCode',
            'DateTimePeriodFormatQualifier',
            'PatientDeathDate',
            'UnitorBasisforMeasurementCode',
            'PatientWeight',
            'PregnancyIndicator'
        ],
        keyPrefix: 'PAT_PatientInformation'
    },
    // Demographic Information
    'DMG': {
        name: 'DemographicInformation',
        fields: [
            'DateTimePeriodFormatQualifier',
            'DependentBirthDate',
            'DependentGenderCode',
            'MaritalStatusCode',
            'CompositeRaceOrEthnicityInformation',
            'CitizenshipStatusCode',
            'CountryCode',
            'BasisofVerificationCode',
            'Quantity',
            'CodeListQualifierCode',
            'IndustryCode'
        ],
        keyPrefix: 'DMG_'
    },
    // Claim Information
    'CLM': {
        name: 'ClaimInformation',
        fields: [
            'PatientControlNumber',
            'TotalClaimChargeAmount',
            'ClaimFilingIndicatorCode',
            'NonInstitutionalClaimTypeCode',
            'HealthCareServiceLocationInformation',
            'ProviderorSupplierSignatureIndicator',
            'AssignmentorPlanParticipationCode',
            'BenefitsAssignmentCertificationIndicator',
            'ReleaseofInformationCode',
            'PatientSignatureSourceCode',
            'RelatedCausesInformation',
            'SpecialProgramIndicator',
            'YesNoConditionorResponseCode',
            'LevelofServiceCode',
            'YesNoConditionorResponseCode',
            'ProviderAgreementCode',
            'ClaimStatusCode',
            'YesNoConditionorResponseCode',
            'PredeterminationofBenefitsCode',
            'DelayReasonCode'
        ],
        composite: {
            4: {
                subFields: [
                    'FacilityTypeCode',
                    'FacilityCodeQualifier',
                    'ClaimFrequencyTypeCode'
                ]
            }
        },
        keyPrefix: 'CLM_ClaimInformation'
    },
    // Health Care Code Information (diagnosis codes, etc.)
    // Simplified for this pass: first HI becomes HI_HealthCareDiagnosisCode,
    // additional HIs push into HI_ConditionInformation array
    'HI': {
        name: 'HealthCareCodeInformation',
        fields: [
            'HealthCareCodeInformation',
            'HealthCareCodeInformation',
            'HealthCareCodeInformation',
            'HealthCareCodeInformation',
            'HealthCareCodeInformation',
            'HealthCareCodeInformation',
            'HealthCareCodeInformation',
            'HealthCareCodeInformation',
            'HealthCareCodeInformation',
            'HealthCareCodeInformation',
            'HealthCareCodeInformation',
            'HealthCareCodeInformation'
        ],
        composite: (() => {
            const subFields = [
                'CodeListQualifierCode',
                'IndustryCode',
                'DateTimePeriodFormatQualifier',
                'DateTimePeriod',
                'MonetaryAmount',
                'Quantity',
                'VersionIdentifier',
                'IndustryCode',
                'YesNoConditionorResponseCode'
            ];
            const composite = {};
            for (let idx = 0; idx < 12; idx++) {
                composite[idx] = { subFields };
            }
            return composite;
        })(),
        keyPrefix: 'HI_HealthCareDiagnosisCode'
    },
    // Service Line Number
    'LX': {
        name: 'ServiceLineNumber',
        fields: ['AssignedNumber'],
        keyPrefix: 'LX_ServiceLineNumber'
    },
    // Professional Service
    'SV1': {
        name: 'ProfessionalService',
        fields: [
            'CompositeMedicalProcedureIdentifier',
            'LineItemChargeAmount',
            'UnitorBasisforMeasurementCode',
            'ServiceUnitCount',
            'PlaceofServiceCode',
            'ServiceTypeCode',
            'CompositeDiagnosisCodePointer',
            'MonetaryAmount',
            'EmergencyIndicator',
            'MultipleProcedureCode',
            'EPSDTIndicator',
            'FamilyPlanningIndicator',
            'ReviewCode',
            'NationalorLocalAssignedReviewValue',
            'CoPayStatusCode',
            'HealthCareProfessionalShortageAreaCode',
            'ReferenceIdentification',
            'PostalCode',
            'MonetaryAmount',
            'LevelofCareCode',
            'ProviderAgreementCode'
        ],
        composite: {
            0: {
                subFields: [
                    'ProductorServiceIDQualifier',
                    'ProcedureCode',
                    'ProcedureModifier',
                    'ProcedureModifier',
                    'ProcedureModifier',
                    'ProcedureModifier',
                    'Description',
                    'ProductServiceID'
                ]
            },
            6: {
                subFields: [
                    'DiagnosisCodePointer',
                    'DiagnosisCodePointer',
                    'DiagnosisCodePointer',
                    'DiagnosisCodePointer'
                ]
            }
        },
        keyPrefix: 'SV1_ProfessionalService'
    },
    // Helper exports for 837-specific dispatch
    hlLevels: hlLevels837,
    nm1Contexts,
    dtpClaimQualifiers,
    dtpServiceQualifiers
};
// Export for use in browser and Node
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { X12_837_SCHEMA };
}
