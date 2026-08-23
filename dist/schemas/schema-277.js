"use strict";
/**
 * X12 277 (005010X212 TR3) Schema
 * Defines segment structure and field mappings for Health Care Claim Status Response
 */
// HL level definitions and metadata
const hlLevels277 = {
    '20': { key: 'Loop2000A', segmentKey: 'HL_InformationSourceLevel', kind: 'Loop2000A' },
    '21': { key: 'Loop2000B', segmentKey: 'HL_InformationReceiverLevel', kind: 'Loop2000B' },
    '19': { key: 'Loop2000C', segmentKey: 'HL_ServiceProviderLevel', kind: 'Loop2000C' },
    '22': { key: 'Loop2000D', segmentKey: 'HL_SubscriberLevel', kind: 'Loop2000D' },
    '23': { key: 'Loop2000E', segmentKey: 'HL_DependentLevel', kind: 'Loop2000E' }
};
// NM1 field names by HL level kind
const nm1ByLevel = {
    'Loop2000A': 'NM1_PayerName',
    'Loop2000B': 'NM1_InformationReceiverName',
    'Loop2000C': 'NM1_ProviderName',
    'Loop2000D': 'NM1_SubscriberName',
    'Loop2000E': 'NM1_DependentName'
};
// REF01 qualifier codes for claim-level references (best-effort, not independently TR3-verified for 277)
// See refClaimQualifiers below for 6 field mapping pattern
const refClaimQualifiers = {
    '1K': 'REF_PayerClaimControlNumber',
    'BLT': 'REF_InstitutionalBillTypeIdentification',
    'EJ': 'REF_PatientControlNumber',
    'XZ': 'REF_PharmacyPrescriptionNumber',
    'VV': 'REF_VoucherIdentifier',
    'Y4': 'REF_ClaimIdentificationNumberForClearinghousesAndOtherTransmissonIntermediaries'
};
const X12_277_SCHEMA = {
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
    // Trace information
    'TRN': {
        name: 'Trace',
        fields: [
            'TraceTypeCode',
            'CurrentTransactionTraceNumber',
            'OriginatingCompanyIdentifier',
            'ReferenceIdentification'
        ],
        keyPrefix: 'TRN_'
    },
    // Status Information (with composite fields)
    'STC': {
        name: 'StatusInformation',
        fields: [
            'HealthCareClaimStatus',
            'Date',
            'ActionCode',
            'TotalSubmittedChargesForUnitWork',
            'MonetaryAmount',
            'Date',
            'PaymentMethodCode',
            'Date',
            'CheckNumber',
            'HealthCareClaimStatus',
            'HealthCareClaimStatus',
            'FreeformMessageText'
        ],
        composite: {
            0: {
                subFields: [
                    'HealthCareClaimStatusCategoryCode',
                    'StatusCode',
                    'EntityIdentifierCode',
                    'CodeListQualifierCode'
                ]
            },
            9: {
                subFields: [
                    'HealthCareClaimStatusCategoryCode',
                    'StatusCode',
                    'EntityIdentifierCode',
                    'CodeListQualifierCode'
                ]
            },
            10: {
                subFields: [
                    'HealthCareClaimStatusCategoryCode',
                    'StatusCode',
                    'EntityIdentifierCode',
                    'CodeListQualifierCode'
                ]
            }
        },
        keyPrefix: 'STC_'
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
    // Service Information - reuse 835's field structure with composites
    'SVC': {
        name: 'ServiceInformation',
        fields: [
            'CompositeMedicalProcedureIdentifier',
            'LineItemChargeAmount',
            'MonetaryAmount',
            'RevenueCode',
            'Quantity',
            'CompositeMedicalProcedureIdentifier',
            'UnitsofServiceCount'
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
            5: {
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
            }
        },
        keyPrefix: 'SVC_'
    },
    // Helper exports for 277-specific dispatch
    hlLevels: hlLevels277,
    nm1ByLevel,
    refClaimQualifiers
};
// Export for use in browser and Node
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { X12_277_SCHEMA };
}
