"use strict";
/**
 * X12 835 (005010X221A1 TR3) Schema
 * Defines segment structure and field mappings for Health Care Claim Payment/Advice
 */
// BPR positions 5-15 use placeholder names, low priority
// Other field names sourced from Signetic edi-schema TS package (authoritative TR3 reference)
const X12_835_SCHEMA = {
    // Header segments
    'BPR': {
        name: 'FinancialInformation',
        fields: [
            'TransactionHandlingCode',
            'TotalPremiumPaymentAmount',
            'CreditorDebitFlagCode',
            'PaymentMethodCode',
            'OffsetAccount',
            'DepositBankRoutingNumber',
            'BankAccountNumber',
            'BankAccountTypeCode',
            'OriginatingCompanyIdentifier',
            'OriginatingCompanySupplementalCode',
            'DFIIDNumberQualifier',
            'DFIIDNumber',
            'AccumulatedMonetaryAmount',
            'LoanTypeCode',
            'PPAIndicator',
            'CheckIssueorEFTEffectiveDate'
        ],
        keyPrefix: 'BPR_FinancialInformation'
    },
    'TRN': {
        name: 'ReassociationTraceNumber',
        fields: [
            'TraceTypeCode',
            'CurrentTransactionTraceNumber',
            'OriginatingCompanyIdentifier'
        ],
        keyPrefix: 'TRN_ReassociationTraceNumber'
    },
    'REF': {
        name: 'Reference',
        fields: [
            'ReferenceIdentificationQualifier',
            'ReferenceIdentification',
            'Description',
            'ReferenceIdentifier'
        ],
        qualifierField: 0,
        qualifiers: {
            'EV': { keyPrefix: 'REF_ReceiverIdentification', wrapper: 'AllREF' },
            'F2': { keyPrefix: 'REF_VersionIdentification', wrapper: 'AllREF' },
            '2U': { keyPrefix: 'REF_AdditionalPayerIdentification', wrapper: null, array: true },
            'TJ': { keyPrefix: 'REF_PayeeAdditionalIdentification', wrapper: null, array: true },
            'LU': { keyPrefix: 'REF_ServiceIdentification', wrapper: 'AllREF', array: true }
        },
        defaultKeyPrefix: 'REF_',
        defaultWrapper: 'AllREF'
    },
    'REF_CLAIM': {
        name: 'ClaimReference',
        fields: [
            'ReferenceIdentificationQualifier',
            'ReferenceIdentification',
            'Description',
            'ReferenceIdentifier'
        ],
        qualifierField: 0,
        qualifiers: {
            '28': { keyPrefix: 'REF_OtherClaimRelatedIdentification', wrapper: 'AllREF', array: true },
            '6P': { keyPrefix: 'REF_OtherClaimRelatedIdentification', wrapper: 'AllREF', array: true },
            '9A': { keyPrefix: 'REF_OtherClaimRelatedIdentification', wrapper: 'AllREF', array: true },
            '9C': { keyPrefix: 'REF_OtherClaimRelatedIdentification', wrapper: 'AllREF', array: true },
            'BB': { keyPrefix: 'REF_OtherClaimRelatedIdentification', wrapper: 'AllREF', array: true },
            'CE': { keyPrefix: 'REF_OtherClaimRelatedIdentification', wrapper: 'AllREF', array: true },
            'EA': { keyPrefix: 'REF_OtherClaimRelatedIdentification', wrapper: 'AllREF', array: true },
            'F8': { keyPrefix: 'REF_OtherClaimRelatedIdentification', wrapper: 'AllREF', array: true },
            'G1': { keyPrefix: 'REF_OtherClaimRelatedIdentification', wrapper: 'AllREF', array: true },
            'G3': { keyPrefix: 'REF_OtherClaimRelatedIdentification', wrapper: 'AllREF', array: true },
            'IG': { keyPrefix: 'REF_OtherClaimRelatedIdentification', wrapper: 'AllREF', array: true },
            '1L': { keyPrefix: 'REF_OtherClaimRelatedIdentification', wrapper: 'AllREF', array: true },
            '1W': { keyPrefix: 'REF_OtherClaimRelatedIdentification', wrapper: 'AllREF', array: true },
            '0B': { keyPrefix: 'REF_RenderingProviderIdentification', wrapper: 'AllREF', array: true },
            '1A': { keyPrefix: 'REF_RenderingProviderIdentification', wrapper: 'AllREF', array: true },
            '1B': { keyPrefix: 'REF_RenderingProviderIdentification', wrapper: 'AllREF', array: true },
            '1C': { keyPrefix: 'REF_RenderingProviderIdentification', wrapper: 'AllREF', array: true },
            '1D': { keyPrefix: 'REF_RenderingProviderIdentification', wrapper: 'AllREF', array: true },
            '1G': { keyPrefix: 'REF_RenderingProviderIdentification', wrapper: 'AllREF', array: true },
            '1H': { keyPrefix: 'REF_RenderingProviderIdentification', wrapper: 'AllREF', array: true },
            '1J': { keyPrefix: 'REF_RenderingProviderIdentification', wrapper: 'AllREF', array: true },
            'D3': { keyPrefix: 'REF_RenderingProviderIdentification', wrapper: 'AllREF', array: true },
            'G2': { keyPrefix: 'REF_RenderingProviderIdentification', wrapper: 'AllREF', array: true },
            'HPI': { keyPrefix: 'REF_RenderingProviderIdentification', wrapper: 'AllREF', array: true },
            'SY': { keyPrefix: 'REF_RenderingProviderIdentification', wrapper: 'AllREF', array: true },
            'TJ': { keyPrefix: 'REF_RenderingProviderIdentification', wrapper: 'AllREF', array: true }
        }
    },
    'REF_SERVICE': {
        name: 'ServiceReference',
        fields: [
            'ReferenceIdentificationQualifier',
            'ReferenceIdentification',
            'Description',
            'ReferenceIdentifier'
        ],
        qualifierField: 0,
        qualifiers: {
            'LU': { keyPrefix: 'REF_ServiceIdentification', wrapper: 'AllREF', array: true },
            '1S': { keyPrefix: 'REF_ServiceIdentification', wrapper: 'AllREF', array: true },
            'APC': { keyPrefix: 'REF_ServiceIdentification', wrapper: 'AllREF', array: true },
            'RB': { keyPrefix: 'REF_ServiceIdentification', wrapper: 'AllREF', array: true },
            'BB': { keyPrefix: 'REF_ServiceIdentification', wrapper: 'AllREF', array: true },
            'E9': { keyPrefix: 'REF_ServiceIdentification', wrapper: 'AllREF', array: true },
            'G1': { keyPrefix: 'REF_ServiceIdentification', wrapper: 'AllREF', array: true },
            'G3': { keyPrefix: 'REF_ServiceIdentification', wrapper: 'AllREF', array: true },
            '6R': { keyPrefix: 'REF_LineItemControlNumber', wrapper: 'AllREF', array: true },
            '0B': { keyPrefix: 'REF_RenderingProviderInformation', wrapper: 'AllREF', array: true },
            '1A': { keyPrefix: 'REF_RenderingProviderInformation', wrapper: 'AllREF', array: true },
            '1B': { keyPrefix: 'REF_RenderingProviderInformation', wrapper: 'AllREF', array: true },
            '1C': { keyPrefix: 'REF_RenderingProviderInformation', wrapper: 'AllREF', array: true },
            '1D': { keyPrefix: 'REF_RenderingProviderInformation', wrapper: 'AllREF', array: true },
            '1G': { keyPrefix: 'REF_RenderingProviderInformation', wrapper: 'AllREF', array: true },
            '1H': { keyPrefix: 'REF_RenderingProviderInformation', wrapper: 'AllREF', array: true },
            '1J': { keyPrefix: 'REF_RenderingProviderInformation', wrapper: 'AllREF', array: true },
            'D3': { keyPrefix: 'REF_RenderingProviderInformation', wrapper: 'AllREF', array: true },
            'G2': { keyPrefix: 'REF_RenderingProviderInformation', wrapper: 'AllREF', array: true },
            'HPI': { keyPrefix: 'REF_RenderingProviderInformation', wrapper: 'AllREF', array: true },
            'SY': { keyPrefix: 'REF_RenderingProviderInformation', wrapper: 'AllREF', array: true },
            'TJ': { keyPrefix: 'REF_RenderingProviderInformation', wrapper: 'AllREF', array: true },
            '0K': { keyPrefix: 'REF_HealthCarePolicyIdentification', wrapper: 'AllREF', array: true }
        }
    },
    'DTM': {
        name: 'DateTime',
        fields: [
            'DateTimeQualifier',
            'Date',
            'DateTimeFormatQualifier',
            'DateTimePeriod'
        ],
        qualifierField: 0,
        qualifiers: {
            '405': { keyPrefix: 'DTM_ProductionDate', wrapper: null },
            '232': { keyPrefix: 'DTM_StatementFromorToDate', wrapper: 'AllDTM', array: true },
            '233': { keyPrefix: 'DTM_StatementFromorToDate', wrapper: 'AllDTM', array: true },
            '050': { keyPrefix: 'DTM_ClaimReceivedDate', wrapper: 'AllDTM' },
            '036': { keyPrefix: 'DTM_CoverageExpirationDate', wrapper: 'AllDTM' },
            '472': { keyPrefix: 'DTM_ServiceDate', wrapper: null, array: true }
        },
        defaultKeyPrefix: 'DTM_',
        defaultWrapper: null
    },
    'CUR': {
        name: 'ForeignCurrencyInformation',
        fields: [
            'EntityIdentifierCode',
            'CurrencyCode',
            'ExchangeRate',
            'EntityIdentifierCode',
            'CurrencyCode',
            'CurrencyMarketExchangeCode',
            'DateTimeQualifier',
            'Date',
            'Time',
            'DateTimeQualifier',
            'Date',
            'Time',
            'DateTimeQualifier',
            'Date',
            'Time',
            'DateTimeQualifier',
            'Date',
            'Time',
            'DateTimeQualifier',
            'Date',
            'Time'
        ],
        keyPrefix: 'CUR_ForeignCurrencyInformation'
    },
    // N1 and related (loop contexts)
    'N1': {
        name: 'EntityIdentification',
        fields: [
            'EntityIdentifierCode',
            'PremiumPayerName',
            'IdentificationCodeQualifier',
            'IntermediaryBankIdentifier'
        ],
        loopStarter: true
    },
    'N3': {
        name: 'Address',
        fields: ['AddressInformation', 'AddressInformation']
        // keyPrefix intentionally omitted - N3 label depends on Loop1000A vs Loop1000B context, see edi-json.js
    },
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
        // keyPrefix intentionally omitted - N4 label depends on Loop1000A vs Loop1000B context, see edi-json.js
    },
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
        qualifierField: 0,
        qualifiers: {
            'CX': { keyPrefix: 'PER_PayerBusinessContactInformation', wrapper: 'AllPER' },
            'BL': { keyPrefix: 'PER_PayerTechnicalContactInformation', wrapper: 'AllPER', array: true },
            'IC': { keyPrefix: 'PER_PayerWEBSite', wrapper: 'AllPER' }
        },
        defaultKeyPrefix: 'PER_',
        defaultWrapper: 'AllPER'
    },
    'RDM': {
        name: 'RemittanceDeliveryMethod',
        fields: [
            'RemittanceDeliveryMethodCode',
            'PremiumReceiversLastorOrganizationName',
            'PremiumReceiversCommunicationNumber',
            'ReferenceIdentifier',
            'ReferenceIdentifier'
        ],
        keyPrefix: 'RDM_RemittanceDeliveryMethod'
    },
    // Loop2000 and Loop2100
    'LX': {
        name: 'HeaderNumber',
        fields: ['AssignedNumber'],
        keyPrefix: 'LX_HeaderNumber'
    },
    'TS3': {
        name: 'ProviderSummaryInformation',
        fields: [
            'ProviderIdentifier',
            'FacilityTypeCode',
            'FiscalPeriodDate',
            'TotalClaimCount',
            'TotalClaimChargeAmount',
            'MonetaryAmount',
            'MonetaryAmount',
            'MonetaryAmount',
            'MonetaryAmount',
            'MonetaryAmount',
            'MonetaryAmount',
            'MonetaryAmount',
            'TotalMSPPayerAmount',
            'MonetaryAmount',
            'TotalNonLabChargeAmount',
            'MonetaryAmount',
            'TotalHCPCSReportedChargeAmount',
            'TotalHCPCSPayableAmount',
            'MonetaryAmount',
            'TotalProfessionalComponentAmount',
            'TotalMSPPatientLiabilityMetAmount',
            'TotalPatientReimbursementAmount',
            'TotalPIPClaimCount',
            'TotalPIPAdjustmentAmount'
        ],
        keyPrefix: 'TS3_ProviderSummaryInformation'
    },
    'TS2': {
        name: 'ProviderSupplementalSummaryInformation',
        fields: [
            'TotalDRGAmount',
            'TotalFederalSpecificAmount',
            'TotalHospitalSpecificAmount',
            'TotalDisproportionateShareAmount',
            'TotalCapitalAmount',
            'TotalIndirectMedicalEducationAmount',
            'TotalOutlierDayCount',
            'TotalDayOutlierAmount',
            'TotalCostOutlierAmount',
            'AverageDRGLengthofStay',
            'TotalDischargeCount',
            'TotalCostReportDayCount',
            'TotalCoveredDayCount',
            'TotalNoncoveredDayCount',
            'TotalMSPPassThroughAmount',
            'AverageDRGweight',
            'TotalPPSCapitalFSPDRGAmount',
            'TotalPPSCapitalHSPDRGAmount',
            'TotalPPSDSHDRGAmount'
        ],
        keyPrefix: 'TS2_ProviderSupplementalSummaryInformation'
    },
    'CLP': {
        name: 'ClaimPaymentInformation',
        fields: [
            'PatientControlNumber',
            'ClaimStatusCode',
            'TotalClaimChargeAmount',
            'ClaimPaymentAmount',
            'PatientResponsibilityAmount',
            'ClaimFilingIndicatorCode',
            'PayerClaimControlNumber',
            'FacilityTypeCode',
            'ClaimFrequencyCode',
            'PatientStatusCode',
            'DiagnosisRelatedGroupDRGCode',
            'DiagnosisRelatedGroupDRGWeight',
            'DischargeFraction',
            'YesNoConditionorResponseCode'
        ],
        keyPrefix: 'CLP_ClaimPaymentInformation'
    },
    'MIA': {
        name: 'InpatientAdjudicationInformation',
        fields: [
            'CoveredDaysorVisitsCount',
            'MonetaryAmount',
            'LifetimePsychiatricDaysCount',
            'ClaimDRGAmount',
            'ClaimPaymentRemarkCode',
            'ClaimDisproportionateShareAmount',
            'ClaimMSPPassthroughAmount',
            'ClaimPPSCapitalAmount',
            'PPSCapitalFSPDRGAmount',
            'PPSCapitalHSPDRGAmount',
            'PPSCapitalDSHDRGAmount',
            'OldCapitalAmount',
            'PPSCapitalIMEamount',
            'PPSOperatingHospitalSpecificDRGAmount',
            'CostReportDayCount',
            'PPSOperatingFederalSpecificDRGAmount',
            'ClaimPPSCapitalOutlierAmount',
            'ClaimIndirectTeachingAmount',
            'NonpayableProfessionalComponentAmount',
            'ClaimPaymentRemarkCode',
            'ClaimPaymentRemarkCode',
            'ClaimPaymentRemarkCode',
            'ClaimPaymentRemarkCode',
            'PPSCapitalExceptionAmount'
        ],
        keyPrefix: 'MIA_InpatientAdjudicationInformation'
    },
    'MOA': {
        name: 'OutpatientAdjudicationInformation',
        fields: [
            'ReimbursementRate',
            'HCPCSPayableAmount',
            'ClaimPaymentRemarkCode',
            'ClaimPaymentRemarkCode',
            'ClaimPaymentRemarkCode',
            'ClaimPaymentRemarkCode',
            'ClaimPaymentRemarkCode',
            'MonetaryAmount',
            'NonPayableProfessionalComponentBilledAmount'
        ],
        keyPrefix: 'MOA_OutpatientAdjudicationInformation'
    },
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
        qualifierField: 0,
        qualifiers: {
            'QC': { keyPrefix: 'NM1_PatientName', wrapper: 'AllNM1' },
            'IL': { keyPrefix: 'NM1_InsuredName', wrapper: 'AllNM1' },
            '74': { keyPrefix: 'NM1_CorrectedPatient_InsuredName', wrapper: 'AllNM1' },
            '82': { keyPrefix: 'NM1_ServiceProviderName', wrapper: 'AllNM1' }
        },
        defaultKeyPrefix: 'NM1_',
        defaultWrapper: 'AllNM1'
    },
    'AMT': {
        name: 'Amount',
        qualifierField: 0,
        defaultKeyPrefix: 'AMT_',
        defaultWrapper: 'AMT_',
        array: true
    },
    'QTY': {
        name: 'Quantity',
        qualifierField: 0,
        defaultKeyPrefix: 'QTY_',
        defaultWrapper: 'QTY_',
        array: true
    },
    // Loop2110
    'SVC': {
        name: 'ServicePaymentInformation',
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
            0: { subFields: ['ProductorServiceIDQualifier', 'ProcedureCode', 'ProcedureModifier', 'ProcedureModifier', 'ProcedureModifier', 'ProcedureModifier', 'Description', 'ProductServiceID'] },
            5: { subFields: ['ProductorServiceIDQualifier', 'ProcedureCode', 'ProcedureModifier', 'ProcedureModifier', 'ProcedureModifier', 'ProcedureModifier', 'Description', 'ProductServiceID'] }
        },
        keyPrefix: 'SVC_ServicePaymentInformation'
    },
    'CAS': {
        name: 'ServiceAdjustment',
        fields: [
            'ClaimAdjustmentGroupCode',
            'AdjustmentReasonCode',
            'AdjustmentAmount',
            'Quantity',
            'AdjustmentReasonCode',
            'AdjustmentAmount',
            'Quantity',
            'AdjustmentReasonCode',
            'AdjustmentAmount',
            'Quantity',
            'AdjustmentReasonCode',
            'AdjustmentAmount',
            'Quantity',
            'AdjustmentReasonCode',
            'AdjustmentAmount',
            'Quantity',
            'AdjustmentReasonCode',
            'AdjustmentAmount',
            'Quantity'
        ],
        keyPrefix: 'CAS_ServiceAdjustment',
        array: true
    },
    'LQ': {
        name: 'HealthCareRemarkCodes',
        fields: ['CodeListQualifierCode', 'FormIdentifier'],
        keyPrefix: 'LQ_HealthCareRemarkCodes',
        array: true
    },
    // Transaction trailer
    'SE': {
        name: 'TransactionSetTrailer',
        fields: ['NumberofIncludedSegments', 'TransactionSetControlNumber'],
        keyPrefix: 'SE_'
    },
    'PLB': {
        name: 'ProviderAdjustment',
        fields: [
            'ProviderIdentifier',
            'FiscalPeriodDate',
            'AdjustmentIdentifier',
            'ProviderAdjustmentAmount',
            'AdjustmentIdentifier',
            'ProviderAdjustmentAmount',
            'AdjustmentIdentifier',
            'ProviderAdjustmentAmount',
            'AdjustmentIdentifier',
            'ProviderAdjustmentAmount',
            'AdjustmentIdentifier',
            'ProviderAdjustmentAmount',
            'AdjustmentIdentifier',
            'ProviderAdjustmentAmount'
        ],
        composite: {
            2: { subFields: ['AdjustmentReasonCode', 'ProviderAdjustmentIdentifier'] },
            4: { subFields: ['AdjustmentReasonCode', 'ProviderAdjustmentIdentifier'] },
            6: { subFields: ['AdjustmentReasonCode', 'ProviderAdjustmentIdentifier'] },
            8: { subFields: ['AdjustmentReasonCode', 'ProviderAdjustmentIdentifier'] },
            10: { subFields: ['AdjustmentReasonCode', 'ProviderAdjustmentIdentifier'] },
            12: { subFields: ['AdjustmentReasonCode', 'ProviderAdjustmentIdentifier'] }
        },
        keyPrefix: 'PLB_ProviderAdjustment',
        array: true
    }
};
// Export for use in browser and Node
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { X12_835_SCHEMA };
}
