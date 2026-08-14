/**
 * X12 835 (005010X221A1 TR3) Schema
 * Defines segment structure and field mappings for Health Care Claim Payment/Advice
 */

// TR3 element positions best-effort — verify against official 005010X221A1 PDF before relying on exact field names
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
      'MemberGrouporPolicyNumber',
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
      '232': { keyPrefix: 'DTM_ClaimStatementPeriodStart', wrapper: null },
      '233': { keyPrefix: 'DTM_ClaimStatementPeriodEnd', wrapper: null },
      '050': { keyPrefix: 'DTM_ClaimReceivedDate', wrapper: null },
      '036': { keyPrefix: 'DTM_ClaimExpirationDate', wrapper: null },
      '472': { keyPrefix: 'DTM_ServiceDate', wrapper: null, array: true }
    },
    defaultKeyPrefix: 'DTM_',
    defaultWrapper: null
  },
  'CUR': {
    name: 'Currency',
    fields: ['EntityIdentifierCode', 'CurrencyCode'],
    keyPrefix: 'CUR_Currency'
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
    fields: ['ResponseContactAddressLine', 'ResponseContactAddressLine'],
    keyPrefix: 'N3_PayerAddress'
  },
  'N4': {
    name: 'CityStateZip',
    fields: [
      'AdditionalPatientInformationContactCityName',
      'AdditionalPatientInformationContactStateCode',
      'AdditionalPatientInformationContactPostalZoneorZIPCode'
    ],
    keyPrefix: 'N4_PayerCity_State_ZIPCode'
  },
  'PER': {
    name: 'Contact',
    fields: [
      'ContactFunctionCode',
      'ResponseContactName',
      'CommunicationNumberQualifier',
      'ResponseContactCommunicationNumber',
      'CommunicationNumberQualifier2',
      'ResponseContactCommunicationNumber2'
    ],
    qualifierField: 0,
    qualifiers: {
      'CX': { keyPrefix: 'PER_PayerBusinessContactInformation', wrapper: 'AllPER' },
      'BL': { keyPrefix: 'PER_PayerTechnicalContactInformation', wrapper: 'AllPER', array: true }
    },
    defaultKeyPrefix: 'PER_',
    defaultWrapper: 'AllPER'
  },
  'RDM': {
    name: 'RemittanceDeliveryMethod',
    fields: ['ReportTransmissionCode', 'Name', 'CommunicationNumber'],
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
      'AdjudicationOrAdjustmentIndicator',
      'ReferralIndicator',
      'OutsideLabIndicator',
      'LevelofCareCode',
      'ClaimFrequencyTypeCode',
      'PatientStatusCode',
      'ClaimSubmissionReasonCode',
      'DelayReasonCode',
      'TotalClaimChargeAmount',
      'TotalCoveredChargeAmount',
      'TotalNoncoveredChargeAmount',
      'TotalDeniedChargeAmount',
      'TotalProviderPaymentAmount',
      'InterestAmount',
      'TotalContractualAdjustmentAmount',
      'TotalGrammRudmanReductionAmount',
      'TotalMSPPayerAmount',
      'TotalBloodDeductibleAmount',
      'TotalNonPayableProfessionalComponentAmount',
      'TotalPatientReimbursementAmount',
      'TotalPIPClaimCount',
      'TotalPIPAdjustmentAmount'
    ],
    keyPrefix: 'TS3_ProviderSummaryInformation'
  },
  'TS2': {
    name: 'ProviderSupplementalSummaryInformation',
    fields: [
      'DrugPayableAmount',
      'HCPCSPayableAmount',
      'PPSEquivalentAverageChargeAmount',
      'PPSFlatRateChargeAmount',
      'ClaimESRDPaymentAmount',
      'NonLabChargeAmount',
      'FederalSpecializedProgram',
      'APCIndicator'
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
      'LengthOfStayCount',
      'LevelofCareCode',
      'SameDayServiceIndicator'
    ],
    keyPrefix: 'CLP_ClaimPaymentInformation'
  },
  'MIA': {
    name: 'InpatientAdjudicationInformation',
    fields: [
      'LifetimeAcuteCareDaysCount',
      'LifetimeQualifyingStayDaysCount',
      'NonQualifyingStayDaysCount',
      'CoveredDaysCount',
      'CoinsuranceDaysCount',
      'DeductibleDaysCount',
      'CoinsurancePenetrationDaysCount',
      'ExtendedAfterCovenantIndicator',
      'NonCoveredDaysCount',
      'DayOutOfThirtyDaysCount',
      'AccumulatedLifetimeBenefitAmount',
      'LifetimeBenefitDaysCount',
      'ClaimDRGAmount',
      'ClaimPassThroughPerDiemAmount',
      'ClaimCompoundedPerDiemAmount',
      'EstimatedResponsibilityAmount',
      'InpatientAdjudicationIndicator',
      'AdmissionTypeCode',
      'AdmissionSourceCode',
      'PatientStatusCode',
      'DischargeStatusCode',
      'DeathIndicator',
      'CoinsuranceResponsibilityIndicator'
    ],
    keyPrefix: 'MIA_InpatientAdjudicationInformation'
  },
  'MOA': {
    name: 'OutpatientAdjudicationInformation',
    fields: [
      'ReimbursementRate',
      'HCPCSPayableAmount',
      'ClaimESRDPaymentAmount',
      'RemoteServiceIndicatorCode',
      'RemoteServiceRemarkCode',
      'RemoteServiceRemarkCode2',
      'NonPayableProfessionalComponentIndicatorCode',
      'NonPayableProfessionalComponentRemarkCode',
      'NonPayableProfessionalComponentAmount'
    ],
    keyPrefix: 'MOA_OutpatientAdjudicationInformation'
  },
  'NM1': {
    name: 'PatientName',
    fields: [
      'EntityIdentifierCode',
      'EntityTypeQualifier',
      'ResponseContactLastorOrganizationName',
      'ResponseContactFirstName',
      'ResponseContactMiddleName',
      'NamePrefix',
      'NameSuffix',
      'IdentificationCodeQualifier',
      'ResponseContactIdentifier'
    ],
    keyPrefix: 'NM1_PatientName',
    wrapper: 'AllNM1'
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
      'UnitsofServiceCount',
      'UnitsofServiceCount2',
      'UnitofMeasurementCode',
      'UnitsofServiceCount3'
    ],
    composite: { 0: { subFields: ['ProductorServiceIDQualifier', 'ProcedureCode', 'ProcedureModifier'] } },
    keyPrefix: 'SVC_ServicePaymentInformation'
  },
  'CAS': {
    name: 'ServiceAdjustment',
    fields: [
      'ClaimAdjustmentGroupCode',
      'AdjustmentReasonCode',
      'AdjustmentAmount',
      'RemarkCode',
      'AdjustmentReasonCode2',
      'AdjustmentAmount2',
      'RemarkCode2',
      'AdjustmentReasonCode3',
      'AdjustmentAmount3'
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
    name: 'ProviderLevelAdjustment',
    fields: [
      'ProviderIdentifier',
      'FiscalPeriodDate',
      'AdjustmentReasonCode',
      'AdjustmentAmount',
      'AdjustmentReasonCode2',
      'AdjustmentAmount2',
      'AdjustmentReasonCode3',
      'AdjustmentAmount3',
      'AdjustmentReasonCode4',
      'AdjustmentAmount4',
      'AdjustmentReasonCode5',
      'AdjustmentAmount5',
      'AdjustmentReasonCode6',
      'AdjustmentAmount6'
    ],
    keyPrefix: 'PLB_ProviderLevelAdjustment',
    array: true
  }
};

// Export for use in browser and Node
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { X12_835_SCHEMA };
}
