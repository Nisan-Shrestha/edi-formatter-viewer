"use strict";
/**
 * X12 Segment Information - TR3 descriptions for major segments
 * Provides one-line labels for segment tree rendering
 */
const SEGMENT_INFO = {
    ISA: 'Interchange Control Header - envelope wrapper for the entire EDI interchange.',
    GS: 'Functional Group Header - groups transactions by type and purpose.',
    ST: 'Transaction Set Header - marks the beginning of a transaction (e.g., 835 health care claim payment).',
    BPR: 'Financial Information - payment method, amount, and remittance delivery details.',
    TRN: 'Reassociation Trace Number - the check/EFT trace number used to match this remittance to the actual payment.',
    CUR: 'Foreign Currency Information - exchange rates and currency codes.',
    REF: 'Reference Identification - supplemental identifiers (varies by qualifier and loop).',
    DTM: 'Date/Time Reference - varies by qualifier (statement dates, claim received date, etc).',
    N1: 'Entity Identification - payer or payee name/identifier, starts Loop 1000.',
    N3: 'Party Address - street address line.',
    N4: 'Party City/State/ZIP - city, state, and postal code.',
    PER: 'Administrative Contact Information - contact name, phone, email.',
    RDM: 'Remittance Delivery Method - how remittance documents are delivered.',
    LX: 'Header Number - starts a claim group (Loop 2000).',
    TS3: 'Provider Summary Information - provider-level summary for a claim period.',
    TS2: 'Provider Supplemental Summary Information - provider supplemental summary details.',
    CLP: 'Claim Payment Information - claim-level submitted charge, paid amount, patient responsibility, and status. Starts Loop 2100.',
    CAS: 'Claims Adjustment - reason and amount for a claim- or service-level payment adjustment, grouped by adjustment group code.',
    NM1: 'Individual or Organizational Name - patient, insured, provider, etc, identified by qualifier.',
    MIA: 'Inpatient Adjudication Information - inpatient claim adjudication data.',
    MOA: 'Outpatient Adjudication Information - outpatient claim adjudication data.',
    AMT: 'Monetary Amount - varies by qualifier.',
    QTY: 'Quantity - varies by qualifier.',
    SVC: 'Service Payment Information - line-level procedure code, charge, and paid amount. Starts Loop 2110.',
    LQ: 'Health Care Remark Codes - standardized codes for claim remarks.',
    PLB: 'Provider Level Adjustment - adjustments not tied to a specific claim (e.g. prior overpayment recovery).',
    SE: 'Transaction Set Trailer - marks the end of a transaction.',
    GE: 'Functional Group Trailer - marks the end of a functional group.',
    IEA: 'Interchange Control Trailer - marks the end of the interchange.'
};
// Export for use in browser and Node
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { SEGMENT_INFO };
}
