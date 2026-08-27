"use strict";
/**
 * X12 HIPAA transaction-set usage overlay: which segments/loops each
 * transaction set (835/837/277) actually uses, their contextual name,
 * requirement, and max-use - on top of the generic SEGMENT_REFERENCE.
 * Scraped from Stedi's public EDI reference (see PLAN_EDI_REFERENCE.md).
 * Display-only reference data - does not replace the existing
 * schema-835.ts/schema-837.ts/schema-277.ts parse-time dispatch tables.
 */
const TRANSACTION_SET_REFERENCE = {
    "277-A1": {
        "transactionSetId": "277",
        "name": "X212 - Status Request Response",
        "purpose": "This X12 Transaction Set contains the format and establishes the data contents of the Health Care Information Status Notification Transaction Set (277) for use within the context of an Electronic Data Interchange (EDI) environment. This transaction set can be used by a health care payer or authorized agent to notify a provider, recipient, or authorized agent regarding the status of a health care claim or encounter or to request additional information from the provider regarding a health care claim or encounter, health care services review, or transactions related to the provisions of health care. This transaction set is not intended to replace the Health Care Claim Payment/Advice Transaction Set (835) and therefore, will not be used for account payment posting. The notification may be at a summary or service line detail level. The notification may be solicited or unsolicited.",
        "heading": [
            {
                "kind": "segment",
                "segmentId": "ST",
                "name": "Transaction Set Header",
                "purpose": "To indicate the start of a transaction set and to assign a control number",
                "requirement": "M",
                "maxUse": "1",
                "sequence": "0100"
            },
            {
                "kind": "segment",
                "segmentId": "BHT",
                "name": "Beginning of Hierarchical Transaction",
                "purpose": "To define the business hierarchical structure of the transaction set and identify the business application purpose and reference data, i.e., number, date, and time",
                "requirement": "M",
                "maxUse": "1",
                "sequence": "0200"
            }
        ],
        "detail": [
            {
                "kind": "loop",
                "loopId": "2000A",
                "level": 2,
                "requirement": "M",
                "repeat": ">1",
                "sequence": "0100"
            },
            {
                "kind": "segment",
                "segmentId": "HL",
                "name": "Information Source Level",
                "purpose": "To identify dependencies among and the content of hierarchically related groups of data segments",
                "requirement": "M",
                "maxUse": "1",
                "sequence": "0100",
                "notes": [
                    "This entity is the payer who has the current status information for the specified claims."
                ]
            },
            {
                "kind": "loop",
                "loopId": "2100A",
                "level": 2,
                "requirement": "M",
                "repeat": "1",
                "sequence": "0500"
            },
            {
                "kind": "segment",
                "segmentId": "NM1",
                "name": "Payer Name",
                "purpose": "To supply the full name of an individual or organizational entity",
                "requirement": "M",
                "maxUse": "1",
                "sequence": "0500"
            },
            {
                "kind": "segment",
                "segmentId": "PER",
                "name": "Payer Contact Information",
                "purpose": "To identify a person or office to whom administrative communications should be directed",
                "requirement": "O",
                "maxUse": "1",
                "sequence": "0800",
                "notes": [
                    "Required when the payer's contact information is not otherwise specified in a Trading Partner Agreement and the Information Receiver does not know how to contact the payer. If not required by this implementation guide, may be provided at the sender's discretion, but cannot be required by the receiver.",
                    "When the communication number represents a telephone number in the United States and other countries using the North American Dialing Plan (for voice, data, fax, etc.), the communication number should always include the area code and phone number using the format AAABBBCCCC. A telephone extension, when applicable is reported in the communication number immediately after the telephone number."
                ]
            },
            {
                "kind": "loop",
                "loopId": "2000B",
                "level": 3,
                "requirement": "M",
                "repeat": ">1",
                "sequence": "0100"
            },
            {
                "kind": "segment",
                "segmentId": "HL",
                "name": "Information Receiver Level",
                "purpose": "To identify dependencies among and the content of hierarchically related groups of data segments",
                "requirement": "M",
                "maxUse": "1",
                "sequence": "0100",
                "notes": [
                    "This entity expects a response from the Information Source. See Section 1.4.1 Transaction Participants for more information on the Information Receiver."
                ]
            },
            {
                "kind": "loop",
                "loopId": "2100B",
                "level": 3,
                "requirement": "M",
                "repeat": "1",
                "sequence": "0500"
            },
            {
                "kind": "segment",
                "segmentId": "NM1",
                "name": "Information Receiver Name",
                "purpose": "To supply the full name of an individual or organizational entity",
                "requirement": "M",
                "maxUse": "1",
                "sequence": "0500",
                "notes": [
                    "This is the individual or organization requesting to receive the status information.;"
                ]
            },
            {
                "kind": "loop",
                "loopId": "2200B",
                "level": 3,
                "requirement": "O",
                "repeat": "1",
                "sequence": "0900"
            },
            {
                "kind": "segment",
                "segmentId": "TRN",
                "name": "Information Receiver Trace Identifier",
                "purpose": "To uniquely identify a transaction to an application",
                "requirement": "M",
                "maxUse": "1",
                "sequence": "0900",
                "notes": [
                    "Required when rejecting claim status requests for errors at Information Source or Information Receiver levels. If not required by this implementation guide, do not send.",
                    "If reporting error status at this level, 2000C, 2000D and 2000E Loops are not used."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "STC",
                "name": "Information Receiver Status Information",
                "purpose": "To report the status, required action, and paid information of a claim or service line",
                "requirement": "M",
                "maxUse": ">1",
                "sequence": "1000",
                "notes": [
                    "See Section 1.4.3 - Status Information (STC) Segment Usage for specific STC segment information related to the hierarchical level, composites and code use."
                ]
            },
            {
                "kind": "loop",
                "loopId": "2000C",
                "level": 4,
                "requirement": "O",
                "repeat": ">1",
                "sequence": "0100"
            },
            {
                "kind": "segment",
                "segmentId": "HL",
                "name": "Service Provider Level",
                "purpose": "To identify dependencies among and the content of hierarchically related groups of data segments",
                "requirement": "M",
                "maxUse": "1",
                "sequence": "0100",
                "notes": [
                    "Required when status was not reported at the Information Receiver level. If not required by this implementation guide, do not send.",
                    "This entity delivered the health care service. See Section 1.4.1 Transaction Participants for more information on the Provider."
                ]
            },
            {
                "kind": "loop",
                "loopId": "2100C",
                "level": 4,
                "requirement": "M",
                "repeat": "2",
                "sequence": "0500"
            },
            {
                "kind": "segment",
                "segmentId": "NM1",
                "name": "Provider Name",
                "purpose": "To supply the full name of an individual or organizational entity",
                "requirement": "M",
                "maxUse": "1",
                "sequence": "0500",
                "notes": [
                    "During the transition to NPI, for those health care providers covered under the NPI mandate, two iterations of the 2100C Loop may be sent to accommodate reporting dual provider identification numbers (NPI and Legacy). When two iterations are reported, the NPI number will be in the iteration where the NM108 qualifier will be 'XX' and the legacy number will be in the iteration where the NM108 qualifier will be either 'SV' or 'FI'.",
                    "After the transition to NPI, for those health care providers covered under the NPI mandate, only one iteration of the 2100C loop may be sent with the NPI reported in the NM109 and NM108=XX."
                ]
            },
            {
                "kind": "loop",
                "loopId": "2200C",
                "level": 4,
                "requirement": "O",
                "repeat": "1",
                "sequence": "0900"
            },
            {
                "kind": "segment",
                "segmentId": "TRN",
                "name": "Provider of Service Trace Identifier",
                "purpose": "To uniquely identify a transaction to an application",
                "requirement": "M",
                "maxUse": "1",
                "sequence": "0900",
                "notes": [
                    "Required when rejecting the claim status request(s) for errors at the provider level. If not required by this implementation guide, do not send.",
                    "If reporting error status at this level, the 2000D and 2000E Loops related to this provider are not used.",
                    "The TRN Segment is syntactically required in order to use the Loop 2200C STC. TRN02 can be either a default value of zero (0) or any value the Information Source chooses to assign."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "STC",
                "name": "Provider Status Information",
                "purpose": "To report the status, required action, and paid information of a claim or service line",
                "requirement": "M",
                "maxUse": ">1",
                "sequence": "1000",
                "notes": [
                    "See Section 1.4.3 - Status Information (STC) Segment Usage for specific STC segment information related to the hierarchical level, composites and code use."
                ]
            },
            {
                "kind": "loop",
                "loopId": "2000D",
                "level": 5,
                "requirement": "O",
                "repeat": ">1",
                "sequence": "0100"
            },
            {
                "kind": "segment",
                "segmentId": "HL",
                "name": "Subscriber Level",
                "purpose": "To identify dependencies among and the content of hierarchically related groups of data segments",
                "requirement": "M",
                "maxUse": "1",
                "sequence": "0100",
                "notes": [
                    "When the patient is the subscriber or a dependent with a unique identification number, the claim status response information is reflected in the 2200D Loop under the Subscriber HL, 2000D Loop (HL03 = 22). The Dependent HL, 2000E Loop is not used. See Section 1.4.1.1 for more information on defining the patient.",
                    "Required when the patient is the subscriber or a dependent with a unique identification number and status was not reported at the Provider level. If not required by this implementation guide, do not send.",
                    "When requesting and responding to claim status for both a subscriber and a dependent of that subscriber, the Subscriber HL Loop 2000D must be followed by the subscriber's claim status data, Loop 2200D. In this instance, HL04=0 would be used. Then the Subscriber HL Loop 2000D must be repeated prior to the dependent HL Loop 2000E and their corresponding claim status data, Loop 2200E. In this instance, HL04=1 would be used. See Section 1.4.2.3 for an example of this structure."
                ]
            },
            {
                "kind": "loop",
                "loopId": "2100D",
                "level": 5,
                "requirement": "M",
                "repeat": "1",
                "sequence": "0500"
            },
            {
                "kind": "segment",
                "segmentId": "NM1",
                "name": "Subscriber Name",
                "purpose": "To supply the full name of an individual or organizational entity",
                "requirement": "M",
                "maxUse": "1",
                "sequence": "0500"
            },
            {
                "kind": "loop",
                "loopId": "2200D",
                "level": 5,
                "requirement": "O",
                "repeat": ">1",
                "sequence": "0900"
            },
            {
                "kind": "segment",
                "segmentId": "TRN",
                "name": "Claim Status Tracking Number",
                "purpose": "To uniquely identify a transaction to an application",
                "requirement": "M",
                "maxUse": "1",
                "sequence": "0900",
                "notes": [
                    "This is the trace or reference number from the originator of the transaction that was provided for this patient's 276 request.",
                    "Required when the patient is the subscriber or a dependent with a unique identification number. If not required by this implementation guide, do not send.",
                    "When the patient is not the subscriber or a dependent with a unique identification number, the Loop 2200E TRN and subsequent segments will be used to reflect the claim status information."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "STC",
                "name": "Claim Level Status Information",
                "purpose": "To report the status, required action, and paid information of a claim or service line",
                "requirement": "M",
                "maxUse": ">1",
                "sequence": "1000",
                "notes": [
                    "See Section 1.4.3 - Status Information (STC) Segment Usage for specific STC segment information related to the hierarchical level, composites and code use."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "REF",
                "name": "Payer Claim Control Number",
                "purpose": "To specify identifying information",
                "requirement": "O",
                "maxUse": "1",
                "sequence": "1100",
                "notes": [
                    "Required when a claim is located in the Information Source's system. If not required by this implementation guide, do not send.",
                    "This is the payer's assigned control number, also known as, Internal Control Number (ICN), Document Control Number (DCN), or Claim Control Number (CCN)."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "REF",
                "name": "Institutional Bill Type Identification",
                "purpose": "To specify identifying information",
                "requirement": "O",
                "maxUse": "1",
                "sequence": "1100",
                "notes": [
                    "Required on institutional claims when different than the value submitted on the 276 request. If not required by this implementation guide, may be provided at the sender's discretion but cannot be required by the receiver."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "REF",
                "name": "Patient Control Number",
                "purpose": "To specify identifying information",
                "requirement": "O",
                "maxUse": "1",
                "sequence": "1100",
                "notes": [
                    "Required when the Patient Control Number was submitted on the 276 request or when available on claims located in the Information Source's system. If not required by this implementation guide, do not send.",
                    "The maximum number of characters supported for the Patient Control Number is `20'."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "REF",
                "name": "Pharmacy Prescription Number",
                "purpose": "To specify identifying information",
                "requirement": "O",
                "maxUse": "1",
                "sequence": "1100",
                "notes": [
                    "Required when the Pharmacy Prescription Number was submitted on the 276 request or when available on claims located in the Information Source's system. If not required by this implementation guide, do not send."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "REF",
                "name": "Voucher Identifier",
                "purpose": "To specify identifying information",
                "requirement": "O",
                "maxUse": "1",
                "sequence": "1100",
                "notes": [
                    "Required when a voucher identifier is associated with the response claim. If not required by this implementation guide, do not send.",
                    "Some payers assign voucher identifiers to a group of claims as part of the payment process prior to payment being issued."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "REF",
                "name": "Claim Identification Number For Clearinghouses and Other Transmission Intermediaries",
                "purpose": "To specify identifying information",
                "requirement": "O",
                "maxUse": "1",
                "sequence": "1100",
                "notes": [
                    "Required when received on the 276 status request. If not required by this implementation guide, do not send."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "DTP",
                "name": "Claim Service Date",
                "purpose": "To specify any or all of a date, a time, or a time period",
                "requirement": "O",
                "maxUse": "1",
                "sequence": "1200",
                "notes": [
                    "For professional claims, this date is derived from the service level dates.",
                    "When reporting a claim level date, use the date from the Information Source's system for claim matches, otherwise return the date from the 276 status request.",
                    "Required for institutional claims or for professional and dental claims when the service line date is not used. If not required by this implementation guide, may be provided at the sender's discretion but cannot be required by the receiver."
                ]
            },
            {
                "kind": "loop",
                "loopId": "2220D",
                "level": 5,
                "requirement": "O",
                "repeat": ">1",
                "sequence": "1800"
            },
            {
                "kind": "segment",
                "segmentId": "SVC",
                "name": "Service Line Information",
                "purpose": "To supply payment and control information to a provider for a particular service",
                "requirement": "M",
                "maxUse": "1",
                "sequence": "1800",
                "notes": [
                    "Required when reporting status for Service Lines. If not required by this implementation guide, do not send.",
                    "For Institutional claims, when both an NUBC revenue code and a HCPCS or HIPPS code are reported, the HCPCS or HIPPS code is reported in SVC01-2 and the revenue code is reported in SVC04. When only a revenue code is used, it is reported in SVC01-2."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "STC",
                "name": "Service Line Status Information",
                "purpose": "To report the status, required action, and paid information of a claim or service line",
                "requirement": "M",
                "maxUse": ">1",
                "sequence": "1900",
                "notes": [
                    "See Section 1.4.3 - Status Information (STC) Segment Usage for specific STC segment information related to the hierarchical level, composites and code use."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "REF",
                "name": "Service Line Item Identification",
                "purpose": "To specify identifying information",
                "requirement": "O",
                "maxUse": "1",
                "sequence": "2000",
                "notes": [
                    "Required when the Service Line Item Identification was submitted on the 276 request and service level status is reported. If not required by this implementation guide, do not send."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "DTP",
                "name": "Service Line Date",
                "purpose": "To specify any or all of a date, a time, or a time period",
                "requirement": "M",
                "maxUse": "1",
                "sequence": "2100"
            },
            {
                "kind": "loop",
                "loopId": "2000E",
                "level": 6,
                "requirement": "O",
                "repeat": ">1",
                "sequence": "0100"
            },
            {
                "kind": "segment",
                "segmentId": "HL",
                "name": "Dependent Level",
                "purpose": "To identify dependencies among and the content of hierarchically related groups of data segments",
                "requirement": "M",
                "maxUse": "1",
                "sequence": "0100",
                "notes": [
                    "When the patient is a dependent, the claim status response information is reflected in the 2200E Loop under the Dependent HL, 2000E Loop (HL03 = 23). See Section 1.4.1.1 for more information on defining the patient.",
                    "Required when the patient is a dependent who does not have a unique identification number. If not required by this implementation guide, do not send."
                ]
            },
            {
                "kind": "loop",
                "loopId": "2100E",
                "level": 6,
                "requirement": "M",
                "repeat": "1",
                "sequence": "0500"
            },
            {
                "kind": "segment",
                "segmentId": "NM1",
                "name": "Dependent Name",
                "purpose": "To supply the full name of an individual or organizational entity",
                "requirement": "M",
                "maxUse": "1",
                "sequence": "0500"
            },
            {
                "kind": "loop",
                "loopId": "2200E",
                "level": 6,
                "requirement": "M",
                "repeat": ">1",
                "sequence": "0900"
            },
            {
                "kind": "segment",
                "segmentId": "TRN",
                "name": "Claim Status Tracking Number",
                "purpose": "To uniquely identify a transaction to an application",
                "requirement": "M",
                "maxUse": "1",
                "sequence": "0900",
                "notes": [
                    "This is the trace or reference number from the originator of the transaction that was provided for this patient's 276 request."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "STC",
                "name": "Claim Level Status Information",
                "purpose": "To report the status, required action, and paid information of a claim or service line",
                "requirement": "M",
                "maxUse": ">1",
                "sequence": "1000",
                "notes": [
                    "See Section 1.4.3 - Status Information (STC) Segment Usage for specific STC segment information related to the hierarchical level, composites and code use."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "REF",
                "name": "Payer Claim Control Number",
                "purpose": "To specify identifying information",
                "requirement": "O",
                "maxUse": "1",
                "sequence": "1100",
                "notes": [
                    "Required when a claim is located in the Information Source's system. If not required by this implementation guide, do not send.",
                    "This is the payer's assigned control number, also known as, Internal Control Number (ICN), Document Control Number (DCN), or Claim Control Number (CCN)."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "REF",
                "name": "Institutional Bill Type Identification",
                "purpose": "To specify identifying information",
                "requirement": "O",
                "maxUse": "1",
                "sequence": "1100",
                "notes": [
                    "Required on institutional claims when different than the value submitted on the 276 request. If not required by this implementation guide, may be provided at the sender's discretion but cannot be required by the receiver."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "REF",
                "name": "Patient Control Number",
                "purpose": "To specify identifying information",
                "requirement": "O",
                "maxUse": "1",
                "sequence": "1100",
                "notes": [
                    "Required when the Patient Control Number was submitted on the 276 request or when available on claims located in the Information Source's system. If not required by this implementation guide, do not send.",
                    "The maximum number of characters supported for the Patient Control Number is `20'."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "REF",
                "name": "Pharmacy Prescription Number",
                "purpose": "To specify identifying information",
                "requirement": "O",
                "maxUse": "1",
                "sequence": "1100",
                "notes": [
                    "Required when the Pharmacy Prescription Number was submitted on the 276 request or when available on claims located in the Information Source's system. If not required by this implementation guide, do not send."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "REF",
                "name": "Voucher Identifier",
                "purpose": "To specify identifying information",
                "requirement": "O",
                "maxUse": "1",
                "sequence": "1100",
                "notes": [
                    "Required when a voucher identifier is associated with the response claim. If not required by this implementation guide, do not send.",
                    "Some payers assign voucher identifiers to a group of claims as part of the payment process prior to payment being issued."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "REF",
                "name": "Claim Identification Number For Clearinghouses and Other Transmission Intermediaries",
                "purpose": "To specify identifying information",
                "requirement": "O",
                "maxUse": "1",
                "sequence": "1100",
                "notes": [
                    "Required when received on the 276 status request. If not required by this implementation guide, do not send."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "DTP",
                "name": "Claim Service Date",
                "purpose": "To specify any or all of a date, a time, or a time period",
                "requirement": "O",
                "maxUse": "1",
                "sequence": "1200",
                "notes": [
                    "For professional claims, this date is derived from the service level dates.",
                    "When reporting a claim level date, use the date from the Information Source's system for claim matches, otherwise return the date from the 276 status request.",
                    "Required for institutional claims or for professional and dental claims when the service line date is not used. If not required by this implementation guide, may be provided at the sender's discretion but cannot be required by the receiver."
                ]
            },
            {
                "kind": "loop",
                "loopId": "2220E",
                "level": 6,
                "requirement": "O",
                "repeat": ">1",
                "sequence": "1800"
            },
            {
                "kind": "segment",
                "segmentId": "SVC",
                "name": "Service Line Information",
                "purpose": "To supply payment and control information to a provider for a particular service",
                "requirement": "M",
                "maxUse": "1",
                "sequence": "1800",
                "notes": [
                    "Required when reporting status for Service Lines. If not required by this implementation guide, do not send.",
                    "For Institutional claims, when both an NUBC revenue code and a HCPCS or HIPPS code are reported, the HCPCS or HIPPS code is reported in SVC01-2 and the revenue code is reported in SVC04. When only a revenue code is used, it is reported in SVC01-2."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "STC",
                "name": "Service Line Status Information",
                "purpose": "To report the status, required action, and paid information of a claim or service line",
                "requirement": "M",
                "maxUse": ">1",
                "sequence": "1900",
                "notes": [
                    "See Section 1.4.3 - Status Information (STC) Segment Usage for specific STC segment information related to the hierarchical level, composites and code use."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "REF",
                "name": "Service Line Item Identification",
                "purpose": "To specify identifying information",
                "requirement": "O",
                "maxUse": "1",
                "sequence": "2000",
                "notes": [
                    "Required when the Service Line Item Identification was submitted on the 276 request and service level status is reported. If not required by this implementation guide, do not send."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "DTP",
                "name": "Service Line Date",
                "purpose": "To specify any or all of a date, a time, or a time period",
                "requirement": "M",
                "maxUse": "1",
                "sequence": "2100"
            },
            {
                "kind": "segment",
                "segmentId": "SE",
                "name": "Transaction Set Trailer",
                "purpose": "To indicate the end of the transaction set and provide the count of the transmitted segments (including the beginning (ST) and ending (SE) segments)",
                "requirement": "M",
                "maxUse": "1",
                "sequence": "2700"
            }
        ],
        "summary": []
    },
    "835-W1": {
        "transactionSetId": "835",
        "name": "X221A1 - Health Care Claim Payment/Advice",
        "purpose": "This X12 Transaction Set contains the format and establishes the data contents of the Health Care Claim Payment/Advice Transaction Set (835) for use within the context of the Electronic Data Interchange (EDI) environment.\nThis transaction set can be used to make a payment, send an Explanation of Benefits (EOB) remittance advice, or make a payment and send an EOB remittance advice only from a health insurer to a health care provider either directly or via a financial institution.",
        "heading": [
            {
                "kind": "segment",
                "segmentId": "ST",
                "name": "Transaction Set Header",
                "purpose": "To indicate the start of a transaction set and to assign a control number",
                "requirement": "M",
                "maxUse": "1",
                "sequence": "0100"
            },
            {
                "kind": "segment",
                "segmentId": "BPR",
                "name": "Financial Information",
                "purpose": "To indicate the beginning of a Payment Order/Remittance Advice Transaction Set and total payment amount, or to enable related transfer of funds and/or information from payer to payee to occur",
                "requirement": "M",
                "maxUse": "1",
                "sequence": "0200",
                "notes": [
                    "Use the BPR to address a single payment to a single payee. A payee may represent a single provider, a provider group, or multiple providers in a chain. The BPR contains mandatory information, even when it is not being used to move funds electronically."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "TRN",
                "name": "Reassociation Trace Number",
                "purpose": "To uniquely identify a transaction to an application",
                "requirement": "M",
                "maxUse": "1",
                "sequence": "0400",
                "notes": [
                    "This segment's purpose is to uniquely identify this transaction set and to aid in reassociating payments and remittances that have been separated."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "CUR",
                "name": "Foreign Currency Information",
                "purpose": "To specify the currency (dollars, pounds, francs, etc.) used in a transaction",
                "requirement": "O",
                "maxUse": "1",
                "sequence": "0500",
                "notes": [
                    "When the CUR segment is not present, the currency of payment is defined as US dollars.",
                    "Required when the payment is not being made in US dollars. If not required by this implementation guide, do not send."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "REF",
                "name": "Receiver Identification",
                "purpose": "To specify identifying information",
                "requirement": "O",
                "maxUse": "1",
                "sequence": "0600",
                "notes": [
                    "This is the business identification information for the transaction receiver. This may be different than the EDI address or identifier of the receiver. This is the initial receiver of the transaction. This information must not be updated if the transaction is routed through multiple intermediaries, such as clearinghouses, before reaching the payee.",
                    "Required when the receiver of the transaction is other than the payee (e.g., a clearinghouse or billing service). If not required by this implementation guide, may be provided at sender's discretion, but cannot be required by the receiver."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "REF",
                "name": "Version Identification",
                "purpose": "To specify identifying information",
                "requirement": "O",
                "maxUse": "1",
                "sequence": "0600",
                "notes": [
                    "Update this reference number whenever a change in the version or release number affects the 835. (This is not the ANSI ASCX12 version number as reported in the GS segment.)",
                    "Required when necessary to report the version number of the adjudication system that generated the claim payments in order for the payer to resolve customer service questions from the payee. If not required by this implementation guide, do not send."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "DTM",
                "name": "Production Date",
                "purpose": "To specify pertinent dates and times",
                "requirement": "O",
                "maxUse": "1",
                "sequence": "0700",
                "notes": [
                    "If your adjudication cycle completed on Thursday and your 835 is produced on Saturday, you are required to populate this segment with Thursday's date.",
                    "Required when the cut off date of the adjudication system remittance run is different from the date of the 835 as identified in the related GS04 element. If not required by this implementation guide, may be provided at the sender's discretion, but cannot be required by the receiver."
                ]
            },
            {
                "kind": "loop",
                "loopId": "1000A",
                "level": 1,
                "requirement": "M",
                "repeat": "1",
                "sequence": "0800"
            },
            {
                "kind": "segment",
                "segmentId": "N1",
                "name": "Payer Identification",
                "purpose": "To identify a party by type of organization, name, and code",
                "requirement": "M",
                "maxUse": "1",
                "sequence": "0800",
                "notes": [
                    "Use this N1 loop to provide the name/address information for the payer.",
                    "The payer's secondary identifying reference number is provided in N104, if necessary."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "N3",
                "name": "Payer Address",
                "purpose": "To specify the location of the named party",
                "requirement": "M",
                "maxUse": "1",
                "sequence": "1000"
            },
            {
                "kind": "segment",
                "segmentId": "N4",
                "name": "Payer City, State, ZIP Code",
                "purpose": "To specify the geographic place of the named party",
                "requirement": "M",
                "maxUse": "1",
                "sequence": "1100"
            },
            {
                "kind": "segment",
                "segmentId": "REF",
                "name": "Additional Payer Identification",
                "purpose": "To specify identifying information",
                "requirement": "O",
                "maxUse": "4",
                "sequence": "1200",
                "notes": [
                    "The ID available in the TRN and N1 segments must be used before using the REF segment.",
                    "Required when additional payer identification numbers beyond those in the TRN and Payer N1 segments are needed. If not required by this implementation guide, may be sent at sender's discretion, but cannot be required by the receiver."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "PER",
                "name": "Payer Business Contact Information",
                "purpose": "To identify a person or office to whom administrative communications should be directed",
                "requirement": "O",
                "maxUse": "1",
                "sequence": "1300",
                "notes": [
                    "When the communication number represents a telephone number in the United States and other countries using the North American Dialing Plan (for voice, data, fax, etc.), the communication number always includes the area code and phone number using the format AAABBBCCCC. Where AAA is the area code, BBB is the telephone number prefix, and CCCC is the telephone number (e.g. (800) 555-1212 would be represented as 8005551212). The extension number, when applicable, is identified in the next element pair (Communications Number Qualifier and Communication Number) immediately after the telephone number.",
                    "Required when there is a business contact area that would apply to this remittance and all the claims. If not required by this implementation guide, do not send."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "PER",
                "name": "Payer Technical Contact Information",
                "purpose": "To identify a person or office to whom administrative communications should be directed",
                "requirement": "M",
                "maxUse": ">1",
                "sequence": "1300",
                "notes": [
                    "Required to report technical contact information for this remittance advice."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "PER",
                "name": "Payer WEB Site",
                "purpose": "To identify a person or office to whom administrative communications should be directed",
                "requirement": "O",
                "maxUse": "1",
                "sequence": "1300",
                "notes": [
                    "Required when any 2110 loop Healthcare Policy REF Segment is used. If not required by this implementation guide, do not send.",
                    "This is a direct link to the policy location of the un-secure website."
                ]
            },
            {
                "kind": "loop",
                "loopId": "1000B",
                "level": 1,
                "requirement": "M",
                "repeat": "1",
                "sequence": "0800"
            },
            {
                "kind": "segment",
                "segmentId": "N1",
                "name": "Payee Identification",
                "purpose": "To identify a party by type of organization, name, and code",
                "requirement": "M",
                "maxUse": "1",
                "sequence": "0800",
                "notes": [
                    "Use this N1 loop to provide the name/address information of the payee. The identifying reference number is provided in N104."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "N3",
                "name": "Payee Address",
                "purpose": "To specify the location of the named party",
                "requirement": "O",
                "maxUse": "1",
                "sequence": "1000",
                "notes": [
                    "Required when the sender needs to communicate the payee address to a transaction receiver, e.g., a VAN or a clearinghouse. If not required by this implementation guide, may be provided at the sender's discretion, but cannot be required by the receiver."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "N4",
                "name": "Payee City, State, ZIP Code",
                "purpose": "To specify the geographic place of the named party",
                "requirement": "O",
                "maxUse": "1",
                "sequence": "1100",
                "notes": [
                    "Required when the sender needs to communicate the payee address to a transaction receiver, e.g., a VAN or a clearinghouse. If not required by this implementation guide, may be provided at the sender's discretion, but cannot be required by the receiver."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "REF",
                "name": "Payee Additional Identification",
                "purpose": "To specify identifying information",
                "requirement": "O",
                "maxUse": ">1",
                "sequence": "1200",
                "notes": [
                    "Required when identification of the payee is dependent upon an identification number beyond that supplied in the N1 segment. If not required by this implementation guide, may be provided at the sender's discretion, but cannot be required by the receiver."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "RDM",
                "name": "Remittance Delivery Method",
                "purpose": "To identify remittance delivery when remittance is separate from payment",
                "requirement": "O",
                "maxUse": "1",
                "sequence": "1400",
                "notes": [
                    "Required when BPR01 = U or X; and the remittance is to be sent separately from the payment. The payer is responsible to provide the bank with the instructions on how to deliver the remittance information, if not required by this implementation guide, do not send.",
                    "Payer should coordinate this process with their Originating Depository Financial Institution (ODFI)."
                ]
            }
        ],
        "detail": [
            {
                "kind": "loop",
                "loopId": "2000",
                "level": 2,
                "requirement": "O",
                "repeat": ">1",
                "sequence": "0030"
            },
            {
                "kind": "segment",
                "segmentId": "LX",
                "name": "Header Number",
                "purpose": "To reference a line number in a transaction set",
                "requirement": "M",
                "maxUse": "1",
                "sequence": "0030",
                "notes": [
                    "Required when claim/service information is being provided in the transaction. If not required by this implementation guide, do not send.",
                    "The purpose of LX01 is to provide an identification of a particular grouping of claims for sorting purposes.",
                    "In the event that claim/service information must be sorted, the LX segment must precede each series of claim level and service level segments. This number is intended to be unique within each transaction."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "TS3",
                "name": "Provider Summary Information",
                "purpose": "To supply provider-level control information",
                "requirement": "O",
                "maxUse": "1",
                "sequence": "0050",
                "notes": [
                    "TS301 identifies the subsidiary provider.",
                    "The remaining mandatory elements (TS302 through TS305) must be valid with appropriate data, as defined by the TS3 segment.",
                    "Only Medicare Part A uses data elements TS313, TS315, TS317, TS318 and TS320 through TS324. Each monetary amount element is for that provider for this facility type code for loop 2000.",
                    "Required for Medicare Part A or when payers and payees outside the Medicare Part A community need to identify provider subsidiaries whose remittance information is contained in the 835 transactions transmitted to a single provider entity [i.e., the corporate office of a hospital chain]. If not required by this implementation guide, do not send."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "TS2",
                "name": "Provider Supplemental Summary Information",
                "purpose": "To provide supplemental summary control information by provider fiscal year and bill type",
                "requirement": "O",
                "maxUse": "1",
                "sequence": "0070",
                "notes": [
                    "This segment provides summary information specific to an iteration of the LX loop (Table 2).",
                    "Each element represents the total value for the provider/bill type combination in this loop 2000 iteration.",
                    "Required for Medicare Part A. If not required by this implementation guide, do not send."
                ]
            },
            {
                "kind": "loop",
                "loopId": "2100",
                "level": 2,
                "requirement": "M",
                "repeat": ">1",
                "sequence": "0100"
            },
            {
                "kind": "segment",
                "segmentId": "CLP",
                "name": "Claim Payment Information",
                "purpose": "To supply information common to all services of a claim",
                "requirement": "M",
                "maxUse": "1",
                "sequence": "0100",
                "notes": [
                    "For CLP segment occurrence limitations, see section 1.3.2, Other Usage Limitations."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "CAS",
                "name": "Claim Adjustment",
                "purpose": "To supply adjustment reason codes and amounts as needed for an entire claim or for a particular service within the claim being paid",
                "requirement": "O",
                "maxUse": "99",
                "sequence": "0200",
                "notes": [
                    "Payers must use this CAS segment to report claim level adjustments that cause the amount paid to differ from the amount originally charged. See 1.10.2.1, Balancing, and 1.10.2.4, Claim Adjustment and Service Adjustment Segment Theory, for additional information.",
                    "See the SVC TR3 Note #1 for details about per diem adjustments.",
                    "A single CAS segment contains six repetitions of the \"adjustment trio\" composed of adjustment reason code, adjustment amount, and adjustment quantity. These six adjustment trios are used to report up to six adjustments related to a specific Claim Adjustment Group Code (CAS01). The six iterations (trios) of the Adjustment Reason Code related to the Specific Adjustment Group Code must be exhausted before repeating a second iteration of the CAS segment using the same Adjustment Group Code. The first adjustment must be the first non-zero adjustment and is reported in the first adjustment trio (CAS02-CAS04). If there is a second non-zero adjustment, it is reported in the second adjustment trio (CAS05-CAS07), and so on through the sixth adjustment trio (CAS17-CAS19).",
                    "Required when dollar amounts and/or quantities are being adjusted at the claim level. If not required by this implementation guide, do not send."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "NM1",
                "name": "Patient Name",
                "purpose": "To supply the full name of an individual or organizational entity",
                "requirement": "M",
                "maxUse": "1",
                "sequence": "0300",
                "notes": [
                    "Provide the patient's identification number in NM109.",
                    "This segment must provide the information from the original claim. For example, when the claim is submitted as an ASC X12 837 transaction, this is the 2010CA loop NM1 Patient Name Segment unless not present on the original claim, then it is the 2010BA loop NM1 Subscriber name segment.",
                    "The Corrected Patient/Insured Name NM1 segment identifies the adjudicated Insured Name and ID information if different than what was submitted on the claim."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "NM1",
                "name": "Insured Name",
                "purpose": "To supply the full name of an individual or organizational entity",
                "requirement": "O",
                "maxUse": "1",
                "sequence": "0300",
                "notes": [
                    "In the case of Medicare and Medicaid, the insured patient is always the subscriber and this segment is not used.",
                    "Required when the original claim reported the insured or subscriber (for example 837 2010BA loop Subscriber Name NM1 Segment) that is different from the patient. If not required by this implementation guide, do not send.",
                    "This segment contains the same information as reported on the claim (for example 837 2010BA loop Subscriber Name NM1 Segment when the patient was reported in the 2010CA loop Patient Name NM1 Segment)."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "NM1",
                "name": "Corrected Patient/Insured Name",
                "purpose": "To supply the full name of an individual or organizational entity",
                "requirement": "O",
                "maxUse": "1",
                "sequence": "0300",
                "notes": [
                    "Since the patient is always the insured for Medicare and Medicaid, this segment always provides corrected patient information for Medicare and Medicaid. For other carriers, this will always be the corrected insured information.",
                    "Required when needed to provide corrected information about the patient or insured. If not required by this implementation guide, do not send."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "NM1",
                "name": "Service Provider Name",
                "purpose": "To supply the full name of an individual or organizational entity",
                "requirement": "O",
                "maxUse": "1",
                "sequence": "0300",
                "notes": [
                    "This segment provides information about the rendering provider. An identification number is provided in NM109.",
                    "This information is provided to facilitate identification of the claim within a payee's system. Other providers (e.g., Referring provider, supervising provider) related to the claim but not directly related to the payment are not supported and are not necessary for claim identification.",
                    "Required when the rendering provider is different from the payee. If not required by this implementation guide, do not send."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "NM1",
                "name": "Crossover Carrier Name",
                "purpose": "To supply the full name of an individual or organizational entity",
                "requirement": "O",
                "maxUse": "1",
                "sequence": "0300",
                "notes": [
                    "This segment provides information about the crossover carrier. Provide any reference numbers in NM109. The crossover carrier is defined as any payer to which the claim is transferred for further payment after being finalized by the current payer.",
                    "Required when the claim is transferred to another carrier or coverage (CLP02 equals 19, 20, 21 or 23). If not required by this implementation guide, do not send."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "NM1",
                "name": "Corrected Priority Payer Name",
                "purpose": "To supply the full name of an individual or organizational entity",
                "requirement": "O",
                "maxUse": "1",
                "sequence": "0300",
                "notes": [
                    "Provide any reference numbers in NM109. Use of this segment identifies the priority payer. Do not use this segment when the Crossover Carrier NM1 segment is used.",
                    "Required when current payer believes that another payer has priority for making a payment and the claim is not being automatically transferred to that payer. If not required by this implementation guide, do not send."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "NM1",
                "name": "Other Subscriber Name",
                "purpose": "To supply the full name of an individual or organizational entity",
                "requirement": "O",
                "maxUse": "1",
                "sequence": "0300",
                "notes": [
                    "This is the name and ID number of the other subscriber when a corrected priority payer has been identified. When used, either the name or ID must be supplied.",
                    "Required when a corrected priority payer has been identified in another NM1 segment AND the name or ID of the other subscriber is known. If not required by this implementation guide, do not send."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "MIA",
                "name": "Inpatient Adjudication Information",
                "purpose": "To provide claim-level data related to the adjudication of Medicare inpatient claims",
                "requirement": "O",
                "maxUse": "1",
                "sequence": "0330",
                "notes": [
                    "When used outside of the Medicare and Medicaid community only MIA01, 05, 20, 21, 22 and 23 may be used.",
                    "Either MIA or MOA may appear, but not both.",
                    "This segment must not be used for covered days or lifetime reserve days. For covered or lifetime reserve days, use the Supplemental Claim Information Quantities Segment in the Claim Payment Loop.",
                    "All situational quantities and/or monetary amounts in this segment are required when the value of the item is different than zero.",
                    "Required for all inpatient claims when there is a need to report Remittance Advice Remark Codes at the claim level or, the claim is paid by Medicare or Medicaid under the Prospective Payment System (PPS). If not required by this implementation guide, do not send."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "MOA",
                "name": "Outpatient Adjudication Information",
                "purpose": "To convey claim-level data related to the adjudication of Medicare claims not related to an inpatient setting",
                "requirement": "O",
                "maxUse": "1",
                "sequence": "0350",
                "notes": [
                    "Required for outpatient/professional claims where there is a need to report a Remittance Advice Remark Code at the claim level or when the payer is Medicare or Medicaid and MOA01, 02, 08 or 09 are non-zero. If not required by this implementation guide, do not send.",
                    "Either MIA or MOA may appear, but not both.",
                    "All situational quantities and/or monetary amounts in this segment are;required when the value of the item is different than zero."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "REF",
                "name": "Other Claim Related Identification",
                "purpose": "To specify identifying information",
                "requirement": "O",
                "maxUse": "5",
                "sequence": "0400",
                "notes": [
                    "Required when additional reference numbers specific to the claim in the CLP segment are provided to identify information used in the process of adjudicating this claim. If not required by this implementation guide, do not send."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "REF",
                "name": "Rendering Provider Identification",
                "purpose": "To specify identifying information",
                "requirement": "O",
                "maxUse": "10",
                "sequence": "0400",
                "notes": [
                    "The NM1 segment always contains the primary reference number.",
                    "Required when additional rendering provider identification numbers not already reported in the Provider NM1 segment for this claim were submitted on the original claim and impacted adjudication. If not required by this implementation guide, do not send."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "DTM",
                "name": "Statement From or To Date",
                "purpose": "To specify pertinent dates and times",
                "requirement": "O",
                "maxUse": "2",
                "sequence": "0500",
                "notes": [
                    "Dates at the claim level apply to the entire claim, including all service lines. Dates at the service line level apply only to the service line where they appear.",
                    "When claim dates are not provided, service dates are required for every service line.",
                    "When claim dates are provided, service dates are not required, but if used they override the claim dates for individual service lines.",
                    "For retail pharmacy claims, the Claim Statement Period Start Date is equivalent to the prescription filled date.",
                    "Required when the \"Statement From or To Dates\" are not supplied at the service (2110 loop) level. If not required by this implementation guide, may be provided at senders discretion, but cannot be required by the receiver.",
                    "For predeterminations, where there is no service date, the value of DTM02 must be 19000101. Use only when the CLP02 value is 25 - Predetermination Pricing Only - No Payment.",
                    "When payment is being made in advance of services, the use of future dates is allowed."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "DTM",
                "name": "Coverage Expiration Date",
                "purpose": "To specify pertinent dates and times",
                "requirement": "O",
                "maxUse": "1",
                "sequence": "0500",
                "notes": [
                    "Required when payment is denied because of the expiration of coverage. If not required by this implementation guide, do not send."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "DTM",
                "name": "Claim Received Date",
                "purpose": "To specify pertinent dates and times",
                "requirement": "O",
                "maxUse": "1",
                "sequence": "0500",
                "notes": [
                    "Required whenever state or federal regulations or the provider contract mandate interest payment or prompt payment discounts based upon the receipt date of the claim by the payer. If not required by this implementation guide, may be provided at sender's discretion, but cannot be required by the receiver."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "PER",
                "name": "Claim Contact Information",
                "purpose": "To identify a person or office to whom administrative communications should be directed",
                "requirement": "O",
                "maxUse": "2",
                "sequence": "0600",
                "notes": [
                    "Required when there is a claim specific communications contact. If not required by this implementation guide, do not send.",
                    "When the communication number represents a telephone number in the United States and other countries using the North American Dialing Plan (for voice, data, fax, etc.), the communication number always includes the area code and phone number using the format AAABBBCCCC. Where AAA is the area code, BBB is the telephone number prefix, and CCCC is the telephone number (e.g. (800)555-1212 would be represented as 8005551212). The extension number, when applicable, is identified in the next element pair (Communications Number Qualifier and Communication Number) immediately after the telephone number."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "AMT",
                "name": "Claim Supplemental Information",
                "purpose": "To indicate the total monetary amount",
                "requirement": "O",
                "maxUse": "13",
                "sequence": "0620",
                "notes": [
                    "Use this segment to convey information only. It is not part of the financial balancing of the 835.",
                    "Send/receive one AMT for each applicable non-zero value. Do not report any zero values.",
                    "Required when the value of any specific amount identified by the AMT01 qualifier is non-zero. If not required by this implementation guide, do not send."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "QTY",
                "name": "Claim Supplemental Information Quantity",
                "purpose": "To specify quantity information",
                "requirement": "O",
                "maxUse": "14",
                "sequence": "0640",
                "notes": [
                    "Use this segment to convey information only. It is not part of the financial balancing of the 835.",
                    "Send one QTY for each non-zero value. Do not report any zero values.",
                    "Required when the value of a specific quantity identified by the QTY01 qualifier is non-zero. If not required by this implementation guide, do not send."
                ]
            },
            {
                "kind": "loop",
                "loopId": "2110",
                "level": 2,
                "requirement": "O",
                "repeat": "999",
                "sequence": "0700"
            },
            {
                "kind": "segment",
                "segmentId": "SVC",
                "name": "Service Payment Information",
                "purpose": "To supply payment and control information to a provider for a particular service",
                "requirement": "M",
                "maxUse": "1",
                "sequence": "0700",
                "notes": [
                    "See section 1.10.2.1.1 (Service Line Balancing) for additional information.",
                    "The exception to the situational rule occurs with institutional claims when the room per diem is the only service line adjustment. In this instance, a claim level CAS adjustment to the per diem is appropriate (i.e., CAS*CO*78*25~). See section 1.10.2.4.1 for additional information.",
                    "See 1.10.2.6, Procedure Code Bundling and Unbundling, and section 1.10.2.1.1, Service Line Balancing, for important SVC segment usage information.",
                    "Required for all service lines in a professional, dental or outpatient claim priced at the service line level or whenever payment for any service line of the claim is different than the original submitted charges due to service line specific adjustments (excluding cases where the only service specific adjustment is for room per diem). If not required by this implementation guide, do not send."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "DTM",
                "name": "Service Date",
                "purpose": "To specify pertinent dates and times",
                "requirement": "O",
                "maxUse": "2",
                "sequence": "0800",
                "notes": [
                    "Dates at the service line level apply only to the service line where they appear.",
                    "If used for inpatient claims and no service date was provided on the claim then report the through date from the claim level.",
                    "When claim dates are not provided, service dates are required for every service line.",
                    "When claim dates are provided, service dates are not required, but if used they override the claim dates for individual service lines.",
                    "Required when claim level Statement From or Through Dates are not supplied or the service dates are not the same as reported at the claim level. If not required by this implementation guide, may be provided at sender's discretion, but cannot be required by the receiver.",
                    "For retail pharmacy claims, the service date is equivalent to the prescription filled date.",
                    "For predeterminations, where there is no service date, the value of DTM02 must be 19000101. Use only when the CLP02 value is 25 - Predetermination Pricing Only - No Payment.",
                    "When payment is being made in advance of services, the use of future dates is allowed."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "CAS",
                "name": "Service Adjustment",
                "purpose": "To supply adjustment reason codes and amounts as needed for an entire claim or for a particular service within the claim being paid",
                "requirement": "O",
                "maxUse": "99",
                "sequence": "0900",
                "notes": [
                    "An example of this level of CAS is the reduction for the part of the service charge that exceeds the usual and customary charge for the service. See sections 1.10.2.1, Balancing, and 1.10.2.4, Claim Adjustment and Service Adjustment Segment Theory, for additional information.",
                    "Required when dollar amounts are being adjusted specific to the service or when the paid amount for a service line (SVC03) is different than the original submitted charge amount for the service (SVC02). If not required by this implementation guide, do not send.",
                    "A single CAS segment contains six repetitions of the \"adjustment trio\" composed of adjustment reason code, adjustment amount, and adjustment quantity. These six adjustment trios are used to report up to six adjustments related to a specific Claim Adjustment Group Code (CAS01). The six iterations (trios) of the Adjustment Reason Code related to the Specific Adjustment Group Code must be exhausted before repeating a second iteration of the CAS segment using the same Adjustment Group Code. The first adjustment is reported in the first adjustment trio (CAS02-CAS04). If there is a second non-zero adjustment, it is reported in the second adjustment trio (CAS05-CAS07), and so on through the sixth adjustment trio (CAS17-CAS19)."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "REF",
                "name": "Service Identification",
                "purpose": "To specify identifying information",
                "requirement": "O",
                "maxUse": "8",
                "sequence": "1000",
                "notes": [
                    "Required when related service specific reference identifiers were used in the process of adjudicating this service. If not required by this implementation guide, do not send."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "REF",
                "name": "Line Item Control Number",
                "purpose": "To specify identifying information",
                "requirement": "O",
                "maxUse": "1",
                "sequence": "1000",
                "notes": [
                    "This is the Line Item Control Number submitted in the 837, which is utilized by the provider for tracking purposes. See section 1.10.2.11 and 1.10.2.14.1 for additional information on usage with split claims or services. Note - the value in REF02 can include alpha characters.",
                    "Required when a Line Item Control Number was received on the original claim or when claim or service line splitting has occurred. If not required by this implementation guide, do not send."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "REF",
                "name": "Rendering Provider Information",
                "purpose": "To specify identifying information",
                "requirement": "O",
                "maxUse": "10",
                "sequence": "1000",
                "notes": [
                    "Required when the rendering provider for this service is different than the rendering provider applicable at the claim level. If not required by this implementation guide, do not send."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "REF",
                "name": "HealthCare Policy Identification",
                "purpose": "To specify identifying information",
                "requirement": "O",
                "maxUse": "5",
                "sequence": "1000",
                "notes": [
                    "Required when;\r\n-  The payment is adjusted in accordance with the Payer's published Healthcare Policy Code list and\r\n- A Claim Adjustment Reason Code identified by the notation, \"refer to 835 Healthcare Policy identification segment\", in the Claim Adjustment Reason Code List is present in a related CAS segment and\r\n-  The payer has a published enumerated healthcare policy code list available to healthcare providers via an un-secure public website and\r\n-  The payer wishes to supply this policy detail to reduce provider inquiries.\n\r\nIf not required by this implementation guide, may be provided at the sender's discretion, but cannot be required by the receiver.",
                    "Healthcare Policy - A clinical/statutory rule use to determine claim adjudication that cannot be explained by the sole use of a claim adjustment reason code in the CAS segment and Remittance Advise Remark code when appropriate.",
                    "The term Healthcare Policy is intended to include Medical Review Policy, Dental Policy Review, Property and Casualty Policies, Workers Comp Policies and Pharmacy Policies for example Medicare LMRP's.( Local Medicare Review policies) and NCD (National Coverage Determinations).",
                    "This policy segment must not be used to provide a proprietary explanation code or reason for adjustment.",
                    "Supply the Healthcare policy identifier in REF02 as provided by the payer's published Healthcare policy code list. This policy code will be used to explain the policy used to process the claim which resulted in the adjusted payment.",
                    "If this segment is used, the PER (Payer Web Site) segment is required to provide an un-secure WEB contact point where the provider can access the payer's enumerated, published healthcare policy."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "AMT",
                "name": "Service Supplemental Amount",
                "purpose": "To indicate the total monetary amount",
                "requirement": "O",
                "maxUse": "9",
                "sequence": "1100",
                "notes": [
                    "This segment is used to convey information only. It is not part of the financial balancing of the 835.",
                    "Required when the value of any specific amount identified by the AMT01 qualifier is non-zero. If not required by this implementation guide, do not send."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "QTY",
                "name": "Service Supplemental Quantity",
                "purpose": "To specify quantity information",
                "requirement": "O",
                "maxUse": "6",
                "sequence": "1200",
                "notes": [
                    "Use this segment to convey information only. It is not part of the financial balancing of the 835.",
                    "Required when new Federal Medicare or Medicaid mandates require Quantity counts and value of specific quantities identified in the QTY01 qualifier are non-zero. If not required by this implementation guide, do not send."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "LQ",
                "name": "Health Care Remark Codes",
                "purpose": "To identify standard industry codes",
                "requirement": "O",
                "maxUse": "99",
                "sequence": "1300",
                "notes": [
                    "Use this segment to provide informational remarks only. This segment has no impact on the actual payment. Changes in claim payment amounts are provided in the CAS segments.",
                    "Required when remark codes or NCPDP Reject/Payment codes are necessary for the provider to fully understand the adjudication message for a given service line. If not required by this implementation guide, may be provided at the sender's discretion, but cannot be required by the receiver."
                ]
            }
        ],
        "summary": [
            {
                "kind": "segment",
                "segmentId": "PLB",
                "name": "Provider Adjustment",
                "purpose": "To convey provider level adjustment information for debit or credit transactions such as, accelerated payments, cost report settlements for a fiscal year and timeliness report penalties unrelated to a specific claim or service",
                "requirement": "O",
                "maxUse": ">1",
                "sequence": "0100",
                "notes": [
                    "These adjustments can either decrease the payment (a positive number) or increase the payment (a negative number). Zero dollar adjustments are not allowed. Some examples of PLB adjustments are a Periodic Interim Payment (loans and loan repayment) or a capitation payment. Multiple adjustments can be placed in one PLB segment, grouped by the provider identified in PLB01 and the period identified in PLB02. Although the PLB reference numbers are not standardized, refer to 1.10.2.9 (Interest and Prompt Payment Discounts), 1.10.2.10 (Capitation and Related Payments or Adjustments), 1.10.2.12 (Balance Forward Processing), 1.10.2.16 (Post Payment Recovery) and 1.10.2.17 (Claim Overpayment Recovery) for code suggestions and usage guidelines.",
                    "The codes and notations under PLB03 and its components apply equally to PLB05, 07, 09, 11 and 13.",
                    "Required when reporting adjustments to the actual payment that are NOT specific to a particular claim or service. If not required by this implementation guide, do not send."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "SE",
                "name": "Transaction Set Trailer",
                "purpose": "To indicate the end of the transaction set and provide the count of the transmitted segments (including the beginning (ST) and ending (SE) segments)",
                "requirement": "M",
                "maxUse": "1",
                "sequence": "0200"
            }
        ]
    },
    "837-Q1": {
        "transactionSetId": "837",
        "name": "X222A2 - Health Care Claim: Professional",
        "purpose": "This X12 Transaction Set contains the format and establishes the data contents of the Health Care Claim Transaction Set (837) for use within the context of an Electronic Data Interchange (EDI) environment. This transaction set can be used to submit health care claim billing information, encounter information, or both, from providers of health care services to payers, either directly or via intermediary billers and claims clearinghouses. It can also be used to transmit health care claims and billing payment information between payers with different payment responsibilities where coordination of benefits is required or between payers and regulatory agencies to monitor the rendering, billing, and/or payment of health care services within a specific health care/insurance industry segment.\n\nFor purposes of this standard, providers of health care products or services may include entities such as physicians, hospitals and other medical facilities or suppliers, dentists, and pharmacies, and entities providing medical information to meet regulatory requirements. The payer refers to a third party entity that pays claims or administers the insurance product or benefit or both. For example, a payer may be an insurance company, health maintenance organization (HMO), preferred provider organization (PPO), government agency (Medicare, Medicaid, Civilian Health and Medical Program of the Uniformed Services (CHAMPUS), etc.) or an entity such as a third party administrator (TPA) or third party organization (TPO) that may be contracted by one of those groups. A regulatory agency is an entity responsible, by law or rule, for administering and monitoring a statutory benefits program or a specific health care/insurance industry segment.",
        "heading": [
            {
                "kind": "segment",
                "segmentId": "ST",
                "name": "Transaction Set Header",
                "purpose": "To indicate the start of a transaction set and to assign a control number",
                "requirement": "M",
                "maxUse": "1",
                "sequence": "0050"
            },
            {
                "kind": "segment",
                "segmentId": "BHT",
                "name": "Beginning of Hierarchical Transaction",
                "purpose": "To define the business hierarchical structure of the transaction set and identify the business application purpose and reference data, i.e., number, date, and time",
                "requirement": "M",
                "maxUse": "1",
                "sequence": "0100",
                "notes": [
                    "The second example denotes the case where the entire transaction set contains ENCOUNTERS."
                ]
            },
            {
                "kind": "loop",
                "loopId": "1000A",
                "level": 1,
                "requirement": "M",
                "repeat": "1",
                "sequence": "0200"
            },
            {
                "kind": "segment",
                "segmentId": "NM1",
                "name": "Submitter Name",
                "purpose": "To supply the full name of an individual or organizational entity",
                "requirement": "M",
                "maxUse": "1",
                "sequence": "0200",
                "notes": [
                    "The submitter is the entity responsible for the creation and formatting of this transaction."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "PER",
                "name": "Submitter EDI Contact Information",
                "purpose": "To identify a person or office to whom administrative communications should be directed",
                "requirement": "M",
                "maxUse": "2",
                "sequence": "0450",
                "notes": [
                    "When the communication number represents a telephone number in the United States and other countries using the North American Dialing Plan (for voice, data, fax, etc.), the communication number must always include the area code and phone number using the format AAABBBCCCC where AAA is the area code, BBB is the telephone number prefix, and CCCC is the telephone number. Therefore, the following telephone number (555) 555-1234 would be represented as 5555551234. Do not submit long distance access numbers, such as \"1\", in the telephone number. Telephone extensions, when applicable, must be submitted in the next element immediately following the telephone number. When submitting telephone extensions, only submit the numeric extension. Do not include data that indicates an extension, such as \"ext\" or \"x-\".",
                    "The contact information in this segment identifies the person in the submitter organization who deals with data transmission issues. If data transmission problems arise, this is the person to contact in the submitter organization.",
                    "There are 2 repetitions of the PER segment to allow for six possible combinations of communication numbers including extensions."
                ]
            },
            {
                "kind": "loop",
                "loopId": "1000B",
                "level": 1,
                "requirement": "M",
                "repeat": "1",
                "sequence": "0200"
            },
            {
                "kind": "segment",
                "segmentId": "NM1",
                "name": "Receiver Name",
                "purpose": "To supply the full name of an individual or organizational entity",
                "requirement": "M",
                "maxUse": "1",
                "sequence": "0200"
            }
        ],
        "detail": [
            {
                "kind": "loop",
                "loopId": "2000A",
                "level": 2,
                "requirement": "M",
                "repeat": ">1",
                "sequence": "0010"
            },
            {
                "kind": "segment",
                "segmentId": "HL",
                "name": "Billing Provider Hierarchical Level",
                "purpose": "To identify dependencies among and the content of hierarchically related groups of data segments",
                "requirement": "M",
                "maxUse": "1",
                "sequence": "0010"
            },
            {
                "kind": "segment",
                "segmentId": "PRV",
                "name": "Billing Provider Specialty Information",
                "purpose": "To specify the identifying characteristics of a provider",
                "requirement": "O",
                "maxUse": "1",
                "sequence": "0030",
                "notes": [
                    "Required when the payer's adjudication is known to be impacted by the provider taxonomy code.\nIf not required by this implementation guide, do not send."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "CUR",
                "name": "Foreign Currency Information",
                "purpose": "To specify the currency (dollars, pounds, francs, etc.) used in a transaction",
                "requirement": "O",
                "maxUse": "1",
                "sequence": "0100",
                "notes": [
                    "Required when the amounts represented in this transaction are currencies other than the United States dollar. If not required by this implementation guide, do not send.",
                    "It is REQUIRED that all amounts reported within the transaction are of the currency named in this segment. If this segment is not used, then it is required that all amounts in this transaction be expressed in US dollars."
                ]
            },
            {
                "kind": "loop",
                "loopId": "2010AA",
                "level": 2,
                "requirement": "M",
                "repeat": "1",
                "sequence": "0150"
            },
            {
                "kind": "segment",
                "segmentId": "NM1",
                "name": "Billing Provider Name",
                "purpose": "To supply the full name of an individual or organizational entity",
                "requirement": "M",
                "maxUse": "1",
                "sequence": "0150",
                "notes": [
                    "Beginning on the NPI compliance date: When the Billing Provider is an organization health care provider, the organization health care provider's NPI or its subpart's NPI is reported in NM109. When a health care provider organization has determined that it needs to enumerate its subparts, it will report the NPI of a subpart as the Billing Provider. The subpart reported as the Billing Provider MUST always represent the most detailed level of enumeration as determined by the organization health care provider and MUST be the same identifier sent to any trading partner. For additional explanation, see section 1.10.3 Organization Health Care Provider Subpart Presentation.",
                    "Prior to the NPI compliance date, proprietary identifiers necessary for the receiver to identify the Billing Provider entity are to be reported in the REF segment of Loop ID-2010BB.",
                    "The Taxpayer Identifying Number (TIN) of the Billing Provider to be used for 1099 purposes must be reported in the REF segment of this loop.",
                    "The Billing Provider may be an individual only when the health care provider performing services is an independent, unincorporated entity. In these cases, the Billing Provider is the individual whose social security number is used for 1099 purposes. That individual's NPI is reported in NM109, and the individual's Tax Identification Number must be reported in the REF segment of this loop. The individual's NPI must be reported when the individual provider is eligible for an NPI. See section 1.10.1 (Providers who are Not Eligible for Enumeration).",
                    "When the individual or the organization is not a health care provider and, thus, not eligible to receive an NPI (For example, personal care services, carpenters, etc), the Billing Provider should be the legal entity. However, willing trading partners may agree upon varying definitions. Proprietary identifiers necessary for the receiver to identify the entity are to be reported in the Loop ID-2010BB REF, Billing Provider Secondary Identification segment. The TIN to be used for 1099 purposes must be reported in the REF (Tax Identification Number) segment of this loop."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "N3",
                "name": "Billing Provider Address",
                "purpose": "To specify the location of the named party",
                "requirement": "M",
                "maxUse": "1",
                "sequence": "0250",
                "notes": [
                    "The Billing Provider Address must be a street address. Post Office Box or Lock Box addresses are to be sent in the Pay-To Address Loop (Loop ID-2010AB), if necessary."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "N4",
                "name": "Billing Provider City, State, ZIP Code",
                "purpose": "To specify the geographic place of the named party",
                "requirement": "M",
                "maxUse": "1",
                "sequence": "0300"
            },
            {
                "kind": "segment",
                "segmentId": "REF",
                "name": "Billing Provider Tax Identification",
                "purpose": "To specify identifying information",
                "requirement": "M",
                "maxUse": "1",
                "sequence": "0350",
                "notes": [
                    "This is the tax identification number (TIN) of the entity to be paid for the submitted services."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "REF",
                "name": "Billing Provider UPIN/License Information",
                "purpose": "To specify identifying information",
                "requirement": "O",
                "maxUse": "2",
                "sequence": "0350",
                "notes": [
                    "Required prior to the mandated HIPAA National Provider Identifier (NPI) implementation date when a UPIN and/or license number is necessary for the receiver to identify the provider.\nOR\nRequired on or after the mandated NPI implementation date when NM109 of this loop is not used and a UPIN or license number is necessary for the receiver to identify the provider.\nIf not required by this implementation guide, do not send.",
                    "Payer specific secondary identifiers are reported in the Loop ID-2010BB REF, Billing Provider Secondary Identification."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "PER",
                "name": "Billing Provider Contact Information",
                "purpose": "To identify a person or office to whom administrative communications should be directed",
                "requirement": "O",
                "maxUse": "2",
                "sequence": "0400",
                "notes": [
                    "Required when this information is different than that contained in the Loop ID-1000A - Submitter PER segment. If not required by this implementation guide, do not send.;",
                    "When the communication number represents a telephone number in the United States and other countries using the North American Dialing Plan (for voice, data, fax, etc.), the communication number must always include the area code and phone number using the format AAABBBCCCC where AAA is the area code, BBB is the telephone number prefix, and CCCC is the telephone number. Therefore, the following telephone number (555) 555-1234 would be represented as 5555551234. Do not submit long distance access numbers, such as \"1\", in the telephone number. Telephone extensions, when applicable, must be submitted in the next element immediately following the telephone number. When submitting telephone extensions, only submit the numeric extension. Do not include data that indicates an extension, such as \"ext\" or \"x-\".",
                    "There are 2 repetitions of the PER segment to allow for six possible combinations of communication numbers including extensions."
                ]
            },
            {
                "kind": "loop",
                "loopId": "2010AB",
                "level": 3,
                "requirement": "O",
                "repeat": "1",
                "sequence": "0150"
            },
            {
                "kind": "segment",
                "segmentId": "NM1",
                "name": "Pay-to Address Name",
                "purpose": "To supply the full name of an individual or organizational entity",
                "requirement": "M",
                "maxUse": "1",
                "sequence": "0150",
                "notes": [
                    "Required when the address for payment is different than that of the Billing Provider. If not required by this implementation guide, do not send.;",
                    "The purpose of Loop ID-2010AB has changed from previous versions. Loop ID-2010AB only contains address information when different from the Billing Provider Address. There are no applicable identifiers for Pay-To Address information."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "N3",
                "name": "Pay-to Address - ADDRESS",
                "purpose": "To specify the location of the named party",
                "requirement": "M",
                "maxUse": "1",
                "sequence": "0250"
            },
            {
                "kind": "segment",
                "segmentId": "N4",
                "name": "Pay-To Address City, State, ZIP Code",
                "purpose": "To specify the geographic place of the named party",
                "requirement": "M",
                "maxUse": "1",
                "sequence": "0300"
            },
            {
                "kind": "loop",
                "loopId": "2010AC",
                "level": 3,
                "requirement": "O",
                "repeat": "1",
                "sequence": "0150"
            },
            {
                "kind": "segment",
                "segmentId": "NM1",
                "name": "Pay-To Plan Name",
                "purpose": "To supply the full name of an individual or organizational entity",
                "requirement": "M",
                "maxUse": "1",
                "sequence": "0150",
                "notes": [
                    "Required when willing trading partners agree to use this implementation for their subrogation payment requests.",
                    "This loop may only be used when BHT06 = 31."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "N3",
                "name": "Pay-to Plan Address",
                "purpose": "To specify the location of the named party",
                "requirement": "M",
                "maxUse": "1",
                "sequence": "0250"
            },
            {
                "kind": "segment",
                "segmentId": "N4",
                "name": "Pay-To Plan City, State, ZIP Code",
                "purpose": "To specify the geographic place of the named party",
                "requirement": "M",
                "maxUse": "1",
                "sequence": "0300"
            },
            {
                "kind": "segment",
                "segmentId": "REF",
                "name": "Pay-to Plan Secondary Identification",
                "purpose": "To specify identifying information",
                "requirement": "O",
                "maxUse": "1",
                "sequence": "0350",
                "notes": [
                    "Required when an additional identification number to that provided in the NM109 of this loop is necessary to identify the entity.\nIf not required by this implementation guide, do not send."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "REF",
                "name": "Pay-To Plan Tax Identification Number",
                "purpose": "To specify identifying information",
                "requirement": "M",
                "maxUse": "1",
                "sequence": "0350"
            },
            {
                "kind": "loop",
                "loopId": "2000B",
                "level": 4,
                "requirement": "M",
                "repeat": ">1",
                "sequence": "0010"
            },
            {
                "kind": "segment",
                "segmentId": "HL",
                "name": "Subscriber Hierarchical Level",
                "purpose": "To identify dependencies among and the content of hierarchically related groups of data segments",
                "requirement": "M",
                "maxUse": "1",
                "sequence": "0010",
                "notes": [
                    "If a patient can be uniquely identified to the destination payer in Loop ID-2010BB by a unique Member Identification Number, then the patient is the subscriber or is considered to be the subscriber and is identified at this level, and the patient HL in Loop ID-2000C is not used.",
                    "If the patient is not the subscriber and cannot be identified to the destination payer by a unique Member Identification Number or it is not known to the sender if the Member Identification number is unique, both this HL and the patient HL in Loop ID- 2000C are required."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "SBR",
                "name": "Subscriber Information",
                "purpose": "To record information specific to the primary insured and the insurance carrier for that insured",
                "requirement": "M",
                "maxUse": "1",
                "sequence": "0050"
            },
            {
                "kind": "segment",
                "segmentId": "PAT",
                "name": "Patient Information",
                "purpose": "To supply patient information",
                "requirement": "O",
                "maxUse": "1",
                "sequence": "0070",
                "notes": [
                    "Required when the patient is the subscriber or considered to be the subscriber and at least one of the element requirements are met. If not required by this implementation guide, do not send."
                ]
            },
            {
                "kind": "loop",
                "loopId": "2010BA",
                "level": 4,
                "requirement": "M",
                "repeat": "1",
                "sequence": "0150"
            },
            {
                "kind": "segment",
                "segmentId": "NM1",
                "name": "Subscriber Name",
                "purpose": "To supply the full name of an individual or organizational entity",
                "requirement": "M",
                "maxUse": "1",
                "sequence": "0150",
                "notes": [
                    "In worker's compensation or other property and casualty claims, the \"subscriber\" may be a non-person entity (for example, the employer). However, this varies by state."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "N3",
                "name": "Subscriber Address",
                "purpose": "To specify the location of the named party",
                "requirement": "O",
                "maxUse": "1",
                "sequence": "0250",
                "notes": [
                    "Required when the patient is the subscriber or considered to be the  subscriber. If not required by this implementation guide, do not send."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "N4",
                "name": "Subscriber City, State, ZIP Code",
                "purpose": "To specify the geographic place of the named party",
                "requirement": "O",
                "maxUse": "1",
                "sequence": "0300",
                "notes": [
                    "Required when the patient is the subscriber or considered to be the  subscriber. If not required by this implementation guide, do not send."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "DMG",
                "name": "Subscriber Demographic Information",
                "purpose": "To supply demographic information",
                "requirement": "O",
                "maxUse": "1",
                "sequence": "0320",
                "notes": [
                    "Required when the patient is the subscriber or considered to be the  subscriber. If not required by this implementation guide, do not send."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "REF",
                "name": "Subscriber Secondary Identification",
                "purpose": "To specify identifying information",
                "requirement": "O",
                "maxUse": "1",
                "sequence": "0350",
                "notes": [
                    "Required when an additional identification number to that provided in NM109 of this loop is necessary for the claim processor to identify the entity. If not required by this implementation guide, do not send."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "REF",
                "name": "Property and Casualty Claim Number",
                "purpose": "To specify identifying information",
                "requirement": "O",
                "maxUse": "1",
                "sequence": "0350",
                "notes": [
                    "Required when the services included in this claim are to be considered as part of a property and casualty claim. If not required by this implementation guide, do not send.",
                    "This is a property and casualty payer-assigned claim number. Providers receive this number from the property and casualty payer during eligibility determinations or some other communication with that payer. See Section 1.4.2, Property and Casualty, for additional information about property and casualty claims.;",
                    "This segment is not a HIPAA requirement as of this writing."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "PER",
                "name": "Property and Casualty Subscriber Contact Information",
                "purpose": "To identify a person or office to whom administrative communications should be directed",
                "requirement": "O",
                "maxUse": "1",
                "sequence": "0400",
                "notes": [
                    "Required for Property and Casualty claims when this information is deemed necessary by the submitter. If not required by this implementation guide, do not send.",
                    "When the communication number represents a telephone number in the United States and other countries using the North American Dialing Plan (for voice, data, fax, etc.), the communication number must always include the area code and phone number using the format AAABBBCCCC where AAA is the area code, BBB is the telephone number prefix, and CCCC is the telephone number. Therefore, the following telephone number (555) 555-1234 would be represented as 5555551234. Do not submit long distance access numbers, such as \"1\", in the telephone number. Telephone extensions, when applicable, must be submitted in the next element immediately following the telephone number. When submitting telephone extensions, only submit the numeric extension. Do not include data that indicates an extension, such as \"ext\" or \"x-\"."
                ]
            },
            {
                "kind": "loop",
                "loopId": "2010BB",
                "level": 5,
                "requirement": "M",
                "repeat": "1",
                "sequence": "0150"
            },
            {
                "kind": "segment",
                "segmentId": "NM1",
                "name": "Payer Name",
                "purpose": "To supply the full name of an individual or organizational entity",
                "requirement": "M",
                "maxUse": "1",
                "sequence": "0150",
                "notes": [
                    "This is the destination payer.",
                    "For the purposes of this implementation the term payer is synonymous with several other terms, such as, repricer and third party administrator."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "N3",
                "name": "Payer Address",
                "purpose": "To specify the location of the named party",
                "requirement": "O",
                "maxUse": "1",
                "sequence": "0250",
                "notes": [
                    "Required when the payer address is available and the submitter intends for the claim to be printed on paper at the next EDI location (for example, a clearinghouse). If not required by this implementation guide, do not send."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "N4",
                "name": "Payer City, State, ZIP Code",
                "purpose": "To specify the geographic place of the named party",
                "requirement": "O",
                "maxUse": "1",
                "sequence": "0300",
                "notes": [
                    "Required when the payer address is available and the submitter intends for the claim to be printed on paper at the next EDI location (for example, a clearinghouse). If not required by this implementation guide, do not send."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "REF",
                "name": "Payer Secondary Identification",
                "purpose": "To specify identifying information",
                "requirement": "O",
                "maxUse": "3",
                "sequence": "0350",
                "notes": [
                    "Required when an additional identification number to that provided in the NM109 of this loop is necessary to identify the entity.\nIf not required by this implementation guide, do not send."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "REF",
                "name": "Billing Provider Secondary Identification",
                "purpose": "To specify identifying information",
                "requirement": "O",
                "maxUse": "2",
                "sequence": "0350",
                "notes": [
                    "Required prior to the mandated NPI Implementation Date when an additional identification number is necessary for the receiver to identify the provider.\nOR\nRequired on or after the mandated NPI Implementation Date when NM109 in Loop 2010AA is not used and an identification number other than the NPI is necessary for the receiver to identify the provider.\nIf not required by this implementation guide, do not send."
                ]
            },
            {
                "kind": "loop",
                "loopId": "2300",
                "level": null,
                "requirement": "O",
                "repeat": "100",
                "sequence": "1300"
            },
            {
                "kind": "segment",
                "segmentId": "CLM",
                "name": "Claim Information",
                "purpose": "To specify basic data about the claim",
                "requirement": "M",
                "maxUse": "1",
                "sequence": "1300",
                "notes": [
                    "The developers of this implementation guide recommend that trading partners limit the size of the transaction (ST-SE envelope) to a maximum of 5000 CLM segments. There is no recommended limit to the number of ST-SE transactions within a GS-GE or ISA-IEA. Willing trading partners can agree to set limits higher.",
                    "For purposes of this documentation, the claim detail information is presented only in the dependent level. Specific claim detail information can be given in either the subscriber or the dependent hierarchical level. Because of this, the claim information is said to \"float.\" Claim information is positioned in the same hierarchical level that describes its owner-participant, either the subscriber or the dependent. In other words, the claim information, Loop ID-2300, is placed following Loop ID-2010BB in the Subscriber Hierarchical Level (HL) when patient information is sent in Loop ID-2010BA of the Subscriber HL. Claim information is placed in the Patient HL when the patient information is sent in Loop ID-2010CA of the Patient HL. When the patient is the subscriber or is considered to be the subscriber, Loop ID-2000C and Loop ID-2010CA are not sent. See Subscriber/Patient HL Segment explanation in section 1.4.3.2.2.1 for details."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "DTP",
                "name": "Date - Onset of Current Illness or Symptom",
                "purpose": "To specify any or all of a date, a time, or a time period",
                "requirement": "O",
                "maxUse": "1",
                "sequence": "1350",
                "notes": [
                    "Required for the initial medical service or visit performed in response to a medical emergency when the date is available and is different than the date of service. If not required by this implementation guide, do not send.",
                    "This date is the onset of acute symptoms for the current illness or condition."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "DTP",
                "name": "Date - Initial Treatment Date",
                "purpose": "To specify any or all of a date, a time, or a time period",
                "requirement": "O",
                "maxUse": "1",
                "sequence": "1350",
                "notes": [
                    "Required when the Initial Treatment Date is known to impact adjudication for claims involving spinal manipulation, physical therapy, occupational therapy, speech language pathology, dialysis, optical refractions, or pregnancy. If not required by this implementation guide, do not send.",
                    "Dates in Loop ID-2300 apply to all service lines within Loop ID-2400 unless a DTP segment occurs in Loop ID-2400 with the same value in DTP01. In that case, the DTP in Loop ID-2400 overrides the DTP in Loop ID-2300 for that service line only."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "DTP",
                "name": "Date - Last Seen Date",
                "purpose": "To specify any or all of a date, a time, or a time period",
                "requirement": "O",
                "maxUse": "1",
                "sequence": "1350",
                "notes": [
                    "Required when claims involve services for routine foot care and it is known to impact the payer's adjudication process. If not required by this implementation guide, do not send.",
                    "This is the date that the patient was seen by the attending or supervising physician for the qualifying medical condition related to the services performed.",
                    "Dates in Loop ID-2300 apply to all service lines within Loop ID-2400 unless a DTP segment occurs in Loop ID-2400 with the same value in DTP01. In that case, the DTP in Loop ID-2400 overrides the DTP in Loop ID-2300 for that service line only."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "DTP",
                "name": "Date - Acute Manifestation",
                "purpose": "To specify any or all of a date, a time, or a time period",
                "requirement": "O",
                "maxUse": "1",
                "sequence": "1350",
                "notes": [
                    "Required when Loop ID-2300 CR208 = \"A\" or \"M\", the claim involves spinal manipulation, and the payer is Medicare. If not required by this implementation guide, do not send."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "DTP",
                "name": "Date - Accident",
                "purpose": "To specify any or all of a date, a time, or a time period",
                "requirement": "O",
                "maxUse": "1",
                "sequence": "1350",
                "notes": [
                    "Required when CLM11-1 or CLM11-2 has a value of `AA' or `OA'.\nOR\nRequired when CLM11-1 or CLM11-2 has a value of `EM' and this claim is the result of an accident.\nIf not required by this implementation guide, do not send."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "DTP",
                "name": "Date - Last Menstrual Period",
                "purpose": "To specify any or all of a date, a time, or a time period",
                "requirement": "O",
                "maxUse": "1",
                "sequence": "1350",
                "notes": [
                    "Required when, in the judgment of the provider, the services on this claim are related to the patient's pregnancy. If not required by this implementation guide, do not send."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "DTP",
                "name": "Date - Last X-ray Date",
                "purpose": "To specify any or all of a date, a time, or a time period",
                "requirement": "O",
                "maxUse": "1",
                "sequence": "1350",
                "notes": [
                    "Required when claim involves spinal manipulation and an x-ray was taken. If not required by this implementation guide, do not send.",
                    "Dates in Loop ID-2300 apply to all service lines within Loop ID-2400 unless a DTP segment occurs in Loop ID-2400 with the same value in DTP01. In that case, the DTP in Loop ID-2400 overrides the DTP in Loop ID-2300 for that service line only."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "DTP",
                "name": "Date - Hearing and Vision Prescription Date",
                "purpose": "To specify any or all of a date, a time, or a time period",
                "requirement": "O",
                "maxUse": "1",
                "sequence": "1350",
                "notes": [
                    "Required on claims where a prescription has been written for hearing devices or vision frames and lenses and it is being billed on this claim. If not required by this implementation guide, do not send."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "DTP",
                "name": "Date - Disability Dates",
                "purpose": "To specify any or all of a date, a time, or a time period",
                "requirement": "O",
                "maxUse": "1",
                "sequence": "1350",
                "notes": [
                    "Required on claims involving disability where, in the judgment of the provider, the patient was or will be unable to perform the duties normally associated with his/her work.\nOR\nRequired on non-HIPAA claims (for example workers compensation or property and casualty) when required by the claims processor.\nIf not required by this implementation guide, do not send."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "DTP",
                "name": "Date - Last Worked",
                "purpose": "To specify any or all of a date, a time, or a time period",
                "requirement": "O",
                "maxUse": "1",
                "sequence": "1350",
                "notes": [
                    "Required on claims where this information is necessary for adjudication of the claim (for example, workers compensation claims involving absence from work). If not required by this implementation guide, do not send."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "DTP",
                "name": "Date - Authorized Return to Work",
                "purpose": "To specify any or all of a date, a time, or a time period",
                "requirement": "O",
                "maxUse": "1",
                "sequence": "1350",
                "notes": [
                    "Required on claims where this information is necessary for adjudication of the claim (for example, workers compensation claims involving absence from work). If not required by this implementation guide, do not send."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "DTP",
                "name": "Date - Admission",
                "purpose": "To specify any or all of a date, a time, or a time period",
                "requirement": "O",
                "maxUse": "1",
                "sequence": "1350",
                "notes": [
                    "Required on all ambulance claims when the patient was known to be admitted to the hospital.\nOR\nRequired on all claims involving inpatient medical visits.\nIf not required by this implementation guide, do not send."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "DTP",
                "name": "Date - Discharge",
                "purpose": "To specify any or all of a date, a time, or a time period",
                "requirement": "O",
                "maxUse": "1",
                "sequence": "1350",
                "notes": [
                    "Required for inpatient claims when the patient was discharged from the facility and the discharge date is known. If not required by this implementation guide, do not send."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "DTP",
                "name": "Date - Assumed and Relinquished Care Dates",
                "purpose": "To specify any or all of a date, a time, or a time period",
                "requirement": "O",
                "maxUse": "2",
                "sequence": "1350",
                "notes": [
                    "Required to indicate \"assumed care date\" or \"relinquished care date\" when providers share post-operative care (global surgery claims). If not required by this implementation guide, do not send.",
                    "Assumed Care Date is the date care was assumed by another provider during post-operative care. Relinquished Care Date is the date the provider filing this claim ceased post-operative care. See Medicare guidelines for further explanation of these dates.\n\nExample: Surgeon \"A\" relinquished post-operative care to Physician \"B\" five days after surgery. When Surgeon \"A\" submits a claim, \"A\" will use code \"091 - Report End\" to indicate the day the surgeon relinquished care of this patient to Physician \"B\". When Physician \"B\" submits a claim, \"B\" will use code \"090 - Report Start\" to indicate the date they assumed care of this patient from Surgeon \"A\"."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "DTP",
                "name": "Date - Property and Casualty Date of First Contact",
                "purpose": "To specify any or all of a date, a time, or a time period",
                "requirement": "O",
                "maxUse": "1",
                "sequence": "1350",
                "notes": [
                    "Required for Property and Casualty claims when state mandated. If not required by this implementation guide, do not send.",
                    "This is the date the patient first consulted the service provider for this condition. The date of first contact is the date the patient first consulted the provider by any means. It is not necessarily the Initial Treatment Date."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "DTP",
                "name": "Date - Repricer Received Date",
                "purpose": "To specify any or all of a date, a time, or a time period",
                "requirement": "O",
                "maxUse": "1",
                "sequence": "1350",
                "notes": [
                    "Required when a repricer is passing the claim onto the payer. If not required by this implementation guide, do not send."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "PWK",
                "name": "Claim Supplemental Information",
                "purpose": "To identify the type or transmission or both of paperwork or supporting information",
                "requirement": "O",
                "maxUse": "10",
                "sequence": "1550",
                "notes": [
                    "Required when there is a paper attachment following this claim.\nOR\nRequired when attachments are sent electronically (PWK02 = EL) but are transmitted in another functional group (for example, 275) rather than by paper. PWK06 is then used to identify the attached electronic documentation. The number in PWK06 is carried in the TRN of the electronic attachment.\nOR\nRequired when the provider deems it necessary to identify additional information that is being held at the provider's office and is available upon request by the payer (or appropriate entity), but the information is not being submitted with the claim. Use the value of \"AA\" in PWK02 to convey this specific use of the PWK segment.\nIf not required by this implementation guide, do not send."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "CN1",
                "name": "Contract Information",
                "purpose": "To specify basic data about the contract or contract line item",
                "requirement": "O",
                "maxUse": "1",
                "sequence": "1600",
                "notes": [
                    "The developers of this implementation guide note that the CN1 segment is for use only for post-adjudicated claims, which do not meet the definition of a health care claim under HIPAA. Consequently, at the time of this writing, the CN1 segment is for non-HIPAA use only.",
                    "Required when the submitter is contractually obligated to supply this information on post-adjudicated claims. If not required by this implementation guide, do not send."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "AMT",
                "name": "Patient Amount Paid",
                "purpose": "To indicate the total monetary amount",
                "requirement": "O",
                "maxUse": "1",
                "sequence": "1750",
                "notes": [
                    "Required when patient has made payment specifically toward this claim. If not required by this implementation guide, do not send.",
                    "Patient Amount Paid refers to the sum of all amounts paid on the claim by the patient or his or her representative(s)."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "REF",
                "name": "Service Authorization Exception Code",
                "purpose": "To specify identifying information",
                "requirement": "O",
                "maxUse": "1",
                "sequence": "1800",
                "notes": [
                    "Required when mandated by government law or regulation to obtain authorization for specific service(s) but, for the reasons listed in REF02, the service was performed without obtaining the authorization. If not required by this implementation guide, do not send."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "REF",
                "name": "Mandatory Medicare (Section 4081) Crossover Indicator",
                "purpose": "To specify identifying information",
                "requirement": "O",
                "maxUse": "1",
                "sequence": "1800",
                "notes": [
                    "Required when the submitter is Medicare and the claim is a Medigap or COB crossover claim. If not required by this implementation guide, do not send."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "REF",
                "name": "Mammography Certification Number",
                "purpose": "To specify identifying information",
                "requirement": "O",
                "maxUse": "1",
                "sequence": "1800",
                "notes": [
                    "Required when mammography services are rendered by a certified mammography provider. If not required by this implementation guide, do not send."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "REF",
                "name": "Referral Number",
                "purpose": "To specify identifying information",
                "requirement": "O",
                "maxUse": "1",
                "sequence": "1800",
                "notes": [
                    "Required when a referral number is assigned by the payer or Utilization Management Organization (UMO)\nAND\na referral is involved.\nIf not required by this implementation guide, do not send.",
                    "Numbers at this position apply to the entire claim unless they are overridden in the REF segment in Loop ID-2400. A reference identification is considered to be overridden if the value in REF01 is the same in both the Loop ID-2300 REF segment and the Loop ID-2400 REF segment. In that case, the Loop ID-2400 REF applies only to that specific line."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "REF",
                "name": "Prior Authorization",
                "purpose": "To specify identifying information",
                "requirement": "O",
                "maxUse": "1",
                "sequence": "1800",
                "notes": [
                    "Generally, preauthorization numbers are assigned by the payer or UMO to authorize a service prior to its being performed. The UMO (Utilization Management Organization) is generally the entity empowered to make a decision regarding the outcome of a health services review or the owner of information. The prior authorization number carried in this REF is specific to the destination payer reported in the Loop ID-2010BB. If other payers have similar numbers for this claim, report that information in the Loop ID-2330 loop REF which holds that payer's information.",
                    "Numbers at this position apply to the entire claim unless they are overridden in the REF segment in Loop ID-2400. A reference identification is considered to be overridden if the value in REF01 is the same in both the Loop ID-2300 REF segment and the Loop ID-2400 REF segment. In that case, the Loop ID-2400 REF applies only to that specific line.",
                    "Required when an authorization number is assigned by the payer or UMO\nAND\nthe services on this claim were preauthorized.\nIf not required by this implementation guide, do not send."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "REF",
                "name": "Payer Claim Control Number",
                "purpose": "To specify identifying information",
                "requirement": "O",
                "maxUse": "1",
                "sequence": "1800",
                "notes": [
                    "Required when CLM05-3 (Claim Frequency Code) indicates this claim is a replacement or void to a previously adjudicated claim. If not required by this implementation guide, do not send.",
                    "This information is specific to the destination payer reported in Loop ID-2010BB."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "REF",
                "name": "Clinical Laboratory Improvement Amendment (CLIA) Number",
                "purpose": "To specify identifying information",
                "requirement": "O",
                "maxUse": "1",
                "sequence": "1800",
                "notes": [
                    "Required for all CLIA certified facilities performing CLIA covered laboratory services. If not required by this implementation guide, do not send.",
                    "If a CLIA number is indicated at the line level (Loop ID-2400) in addition to the claim level (Loop ID-2300), that would indicate an exception to the CLIA number at the claim level for that individual line.",
                    "In cases where this claim contains both in-house and outsourced  laboratory services, the CLIA Number for laboratory services performed by the Billing or Rendering Provider is reported in this loop. The CLIA number for laboratory services which were outsourced is reported in Loop ID-2400."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "REF",
                "name": "Repriced Claim Number",
                "purpose": "To specify identifying information",
                "requirement": "O",
                "maxUse": "1",
                "sequence": "1800",
                "notes": [
                    "Required when this information is deemed necessary by the repricer. The segment is not completed by providers. The information is completed by repricers only. If not required by this implementation guide, do not send.",
                    "This information is specific to the destination payer reported in Loop ID-2010BB."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "REF",
                "name": "Adjusted Repriced Claim Number",
                "purpose": "To specify identifying information",
                "requirement": "O",
                "maxUse": "1",
                "sequence": "1800",
                "notes": [
                    "Required when this information is deemed necessary by the repricer. The segment is not completed by providers. The information is completed by repricers only. If not required by this implementation guide, do not send.",
                    "This information is specific to the destination payer reported in Loop ID-2010BB."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "REF",
                "name": "Investigational Device Exemption Number",
                "purpose": "To specify identifying information",
                "requirement": "O",
                "maxUse": "1",
                "sequence": "1800",
                "notes": [
                    "Required when claim involves a Food and Drug Administration (FDA) assigned investigational device exemption (IDE) number. When more than one IDE applies, they must be split into separate claims. If not required by this implementation guide, do not send."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "REF",
                "name": "Claim Identifier For Transmission Intermediaries",
                "purpose": "To specify identifying information",
                "requirement": "O",
                "maxUse": "1",
                "sequence": "1800",
                "notes": [
                    "Required when this information is deemed necessary by transmission intermediaries (Automated Clearinghouses, and others) who need to attach their own unique claim number. If not required by this implementation guide, do not send.",
                    "Although this REF is supplied for transmission intermediaries to attach their own unique claim number to a claim, 837-recipients are not required under HIPAA to return this number in any HIPAA transaction. Trading partners may voluntarily agree to this interaction if they wish."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "REF",
                "name": "Medical Record Number",
                "purpose": "To specify identifying information",
                "requirement": "O",
                "maxUse": "1",
                "sequence": "1800",
                "notes": [
                    "Required when the provider needs to identify for future inquiries, the  actual medical record of the patient identified in either Loop ID-2010BA or Loop ID-2010CA for this episode of care. If not required by this implementation guide, do not send."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "REF",
                "name": "Demonstration Project Identifier",
                "purpose": "To specify identifying information",
                "requirement": "O",
                "maxUse": "1",
                "sequence": "1800",
                "notes": [
                    "Required when it is necessary to identify claims which are atypical in ways such as content, purpose, and/or payment, as could be the case for a demonstration or other special project, or a clinical trial. If not required by this implementation guide, do not send."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "REF",
                "name": "Care Plan Oversight",
                "purpose": "To specify identifying information",
                "requirement": "O",
                "maxUse": "1",
                "sequence": "1800",
                "notes": [
                    "Required when the physician is billing Medicare for Care Plan Oversight (CPO). If not required by this implementation guide, do not send.",
                    "This is the number of the home health agency or hospice providing Medicare covered services to the patient for the period during which CPO services were furnished.\n Prior to the mandated HIPAA National Provider Identifier (NPI) implementation date this number is the Medicare Number.\nOn or after the mandated HIPAA National Provider Identifier (NPI) implementation date this is the NPI."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "K3",
                "name": "File Information",
                "purpose": "To transmit a fixed-format record or matrix contents",
                "requirement": "O",
                "maxUse": "10",
                "sequence": "1850",
                "notes": [
                    "Required when ALL of the following conditions are met:\n-  A regulatory agency concludes it must use the K3 to meet an emergency\n legislative requirement;\n-  The administering regulatory agency or other state organization has\n completed each one of the following steps:\n  contacted the X12N workgroup, \n  requested a review of the K3 data requirement to ensure there is not\n   an existing method within the implementation guide to meet this\n   requirement\n-  X12N determines that there is no method to meet the requirement.\nIf not required by this implementation guide, do not send.",
                    "At the time of publication of this implementation, K3 segments have no specific use. The K3 segment is expected to be used only when necessary to meet the unexpected data requirement of a legislative authority. Before this segment can be used : \n- The X12N Health Care Claim workgroup must conclude there is no other available option in the implementation guide to meet the emergency legislative requirement.\n- The requestor must submit a proposal for approval accompanied by the relevant business documentation to the X12N Health Care Claim workgroup chairs and receive approval for the request.\nUpon review of the request, X12N will issue an approval or denial decision to the requesting entity. Approved usage(s) of the K3 segment will be reviewed by the X12N Health Care Claim workgroup to develop a permanent change to include the business case in future transaction implementations.",
                    "Only when all of the requirements above have been met, may the regulatory agency require the temporary use of the K3 segment.",
                    "X12N will submit the necessary data maintenance and refer the request to the appropriate data content committee(s)."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "NTE",
                "name": "Claim Note",
                "purpose": "To transmit information in a free-form format, if necessary, for comment or special instruction",
                "requirement": "O",
                "maxUse": "1",
                "sequence": "1900",
                "notes": [
                    "Required when in the judgment of the provider, the information is needed to substantiate the medical treatment and is not supported elsewhere within the claim data set.\nIf not required by this implementation guide, do not send.",
                    "Information in the NTE segment in Loop ID-2300 applies to the entire claim unless overridden by information in the NTE segment in Loop ID-2400. Information is considered to be overridden when the value in NTE01 in Loop ID-2400 is the same as the value in NTE01 in Loop ID-2300.",
                    "The developers of this implementation guide discourage using narrative information within the 837. Trading partners who use narrative information with claims are strongly encouraged to codify that information within the X12 environment.;"
                ]
            },
            {
                "kind": "segment",
                "segmentId": "CR1",
                "name": "Ambulance Transport Information",
                "purpose": "To supply information related to the ambulance service rendered to a patient",
                "requirement": "O",
                "maxUse": "1",
                "sequence": "1950",
                "notes": [
                    "Required on all claims involving ambulance transport services. If not required by this implementation guide, do not send.",
                    "The CR1 segment in Loop ID-2300 applies to the entire claim unless overridden by a CR1 segment at the service line level in Loop ID-2400 with the same value in CR101."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "CR2",
                "name": "Spinal Manipulation Service Information",
                "purpose": "To supply information related to the chiropractic service rendered to a patient",
                "requirement": "O",
                "maxUse": "1",
                "sequence": "2000",
                "notes": [
                    "Required on chiropractic claims involving spinal manipulation when the information is known to impact the payer's adjudication process. If not required by this implementation guide, do not send."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "CRC",
                "name": "Ambulance Certification",
                "purpose": "To supply information on conditions",
                "requirement": "O",
                "maxUse": "3",
                "sequence": "2200",
                "notes": [
                    "Required when the claim involves ambulance transport services\nAND\nwhen reporting condition codes in any of CRC03 through CRC07. If not required by this implementation guide, do not send.",
                    "The CRC segment in Loop ID-2300 applies to the entire claim unless overridden by a CRC segment at the service line level in Loop ID-2400 with the same value in CRC01.",
                    "Repeat this segment only when it is necessary to report additional unique values to those reported in CRC03 thru CRC07."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "CRC",
                "name": "Patient Condition Information: Vision",
                "purpose": "To supply information on conditions",
                "requirement": "O",
                "maxUse": "3",
                "sequence": "2200",
                "notes": [
                    "Required on vision claims involving replacement lenses or frames when this information is known to impact reimbursement. If not required by this implementation guide, do not send."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "CRC",
                "name": "Homebound Indicator",
                "purpose": "To supply information on conditions",
                "requirement": "O",
                "maxUse": "1",
                "sequence": "2200",
                "notes": [
                    "Required for Medicare claims when an independent laboratory renders an EKG tracing or obtains a specimen from a homebound or institutionalized patient. If not required by this implementation guide, do not send."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "CRC",
                "name": "EPSDT Referral",
                "purpose": "To supply information on conditions",
                "requirement": "O",
                "maxUse": "1",
                "sequence": "2200",
                "notes": [
                    "Required on Early & Periodic Screening, Diagnosis, and Treatment (EPSDT) claims when the screening service is being billed in this claim. If not required by this implementation guide, do not send."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "HI",
                "name": "Health Care Diagnosis Code",
                "purpose": "To supply information related to the delivery of health care",
                "requirement": "M",
                "maxUse": "1",
                "sequence": "2310",
                "notes": [
                    "Do not transmit the decimal point for ICD codes. The decimal point is implied."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "HI",
                "name": "Anesthesia Related Procedure",
                "purpose": "To supply information related to the delivery of health care",
                "requirement": "O",
                "maxUse": "1",
                "sequence": "2310",
                "notes": [
                    "Required on claims where anesthesiology services are being billed or reported when the provider knows the surgical code and knows the adjudication of the claim will depend on provision of the surgical code. If not required by this implementation guide, do not send."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "HI",
                "name": "Condition Information",
                "purpose": "To supply information related to the delivery of health care",
                "requirement": "O",
                "maxUse": "2",
                "sequence": "2310",
                "notes": [
                    "Required when condition information applies to the claim.\nIf not required by this implementation guide, do not send."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "HCP",
                "name": "Claim Pricing/Repricing Information",
                "purpose": "To specify pricing or repricing information about a health care claim or line item",
                "requirement": "O",
                "maxUse": "1",
                "sequence": "2410",
                "notes": [
                    "Required when this information is deemed necessary by the repricer. The segment is not completed by providers. The information is completed by repricers only. If not required by this implementation guide, do not send.",
                    "This information is specific to the destination payer reported in Loop ID-2010BB.",
                    "For capitated encounters, pricing or repricing information usually is not applicable and is provided to qualify other information within the claim."
                ]
            },
            {
                "kind": "loop",
                "loopId": "2310A",
                "level": null,
                "requirement": "O",
                "repeat": "2",
                "sequence": "2500"
            },
            {
                "kind": "segment",
                "segmentId": "NM1",
                "name": "Referring Provider Name",
                "purpose": "To supply the full name of an individual or organizational entity",
                "requirement": "M",
                "maxUse": "1",
                "sequence": "2500",
                "notes": [
                    "Required when this claim involves a referral. If not required by this implementation guide, do not send.",
                    "When reporting the provider who ordered services such as diagnostic and lab, use Loop ID-2310A at the claim level. For ordered services such as Durable Medical Equipment, use Loop ID-2420E at the line level.",
                    "When there is only one referral on the claim, use code \"DN - Referring Provider\". When more than one referral exists and there is a requirement to report the additional referral, use code DN in the first iteration of this loop to indicate the referral received by the rendering provider on this claim. Use code \"P3 - Primary Care Provider\" in the second iteration of the loop to indicate the initial referral from the primary care provider or whatever provider wrote the initial referral for this patient's episode of care being billed/reported in this transaction.",
                    "Information in Loop ID-2310 applies to the entire claim unless overridden on a service line by the presence of Loop ID-2420 with the same value in NM101."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "REF",
                "name": "Referring Provider Secondary Identification",
                "purpose": "To specify identifying information",
                "requirement": "O",
                "maxUse": "3",
                "sequence": "2710",
                "notes": [
                    "The REF segment in Loop ID-2310 applies to the entire claim unless overridden on the service line level by the presence of a REF segment with the same value in REF01.",
                    "Required prior to the mandated HIPAA National Provider Identifier (NPI) implementation date when an identification number other than the NPI is necessary for the receiver to identify the provider.\nOR\nRequired on or after the mandated NPI Implementation Date when NM109 in this loop is not used and an identification number other than the NPI is necessary for the receiver to identify the provider.\nIf not required by this implementation guide, do not send."
                ]
            },
            {
                "kind": "loop",
                "loopId": "2310B",
                "level": null,
                "requirement": "O",
                "repeat": "1",
                "sequence": "2500"
            },
            {
                "kind": "segment",
                "segmentId": "NM1",
                "name": "Rendering Provider Name",
                "purpose": "To supply the full name of an individual or organizational entity",
                "requirement": "M",
                "maxUse": "1",
                "sequence": "2500",
                "notes": [
                    "Required when the Rendering Provider information is different than that carried in Loop ID-2010AA - Billing Provider.\nIf not required by this implementation guide, do not send.",
                    "Used for all types of rendering providers including laboratories. The Rendering Provider is the person or company (laboratory or other facility) who rendered the care. In the case where a substitute provider (locum tenens) was used, enter that provider's information here.",
                    "Information in Loop ID-2310 applies to the entire claim unless overridden on a service line by the presence of Loop ID-2420 with the same value in NM101."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "PRV",
                "name": "Rendering Provider Specialty Information",
                "purpose": "To specify the identifying characteristics of a provider",
                "requirement": "O",
                "maxUse": "1",
                "sequence": "2550",
                "notes": [
                    "Required when adjudication is known to be impacted by the provider taxonomy code. If not required by this implementation guide, do not send.",
                    "The PRV segment in Loop ID-2310 applies to the entire claim unless overridden on the service line level by the presence of a PRV segment with the same value in PRV01."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "REF",
                "name": "Rendering Provider Secondary Identification",
                "purpose": "To specify identifying information",
                "requirement": "O",
                "maxUse": "4",
                "sequence": "2710",
                "notes": [
                    "The REF segment in Loop ID-2310 applies to the entire claim unless overridden on the service line level by the presence of a REF segment with the same value in REF01.",
                    "Required prior to the mandated HIPAA National Provider Identifier (NPI) implementation date when an identification number other than the NPI is necessary for the receiver to identify the provider.\nOR\nRequired on or after the mandated NPI Implementation Date when NM109 in this loop is not used and an identification number other than the NPI is necessary for the receiver to identify the provider.\nIf not required by this implementation guide, do not send."
                ]
            },
            {
                "kind": "loop",
                "loopId": "2310C",
                "level": null,
                "requirement": "O",
                "repeat": "1",
                "sequence": "2500"
            },
            {
                "kind": "segment",
                "segmentId": "NM1",
                "name": "Service Facility Location Name",
                "purpose": "To supply the full name of an individual or organizational entity",
                "requirement": "M",
                "maxUse": "1",
                "sequence": "2500",
                "notes": [
                    "Required when the location of health care service is different than that carried in Loop ID-2010AA (Billing Provider).\nIf not required by this implementation guide, do not send.",
                    "When an organization health care provider's NPI is provided to identify the Service Location, the organization health care provider must be external to the entity identified as the Billing Provider (for example, reference lab). It is not permissible to report an organization health care provider NPI as the Service Location if the entity being identified is a component (for example, subpart) of the Billing Provider. In that case, the subpart must be the Billing Provider.",
                    "The purpose of this loop is to identify specifically where the service was rendered. When reporting ambulance services, do not use this loop. Use Loop ID-2310E - Ambulance Pick-up Location and Loop ID-2310F - Ambulance Drop-off Location.",
                    "Information in Loop ID-2310 applies to the entire claim unless overridden on a service line by the presence of Loop ID-2420 with the same value in NM101."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "N3",
                "name": "Service Facility Location Address",
                "purpose": "To specify the location of the named party",
                "requirement": "M",
                "maxUse": "1",
                "sequence": "2650",
                "notes": [
                    "If service facility location is in an area where there are no street addresses, enter a description of where the service was rendered (for example, \"crossroad of State Road 34 and 45\" or \"Exit near Mile marker 265 on Interstate 80\".)"
                ]
            },
            {
                "kind": "segment",
                "segmentId": "N4",
                "name": "Service Facility Location City, State, ZIP Code",
                "purpose": "To specify the geographic place of the named party",
                "requirement": "M",
                "maxUse": "1",
                "sequence": "2700"
            },
            {
                "kind": "segment",
                "segmentId": "REF",
                "name": "Service Facility Location Secondary Identification",
                "purpose": "To specify identifying information",
                "requirement": "O",
                "maxUse": "3",
                "sequence": "2710",
                "notes": [
                    "Required prior to the mandated HIPAA National Provider Identifier (NPI) implementation date when an identification number other than the NPI is necessary for the receiver to identify the provider.\nOR\nRequired on or after the mandated NPI Implementation Date when NM109 in this loop is not used and an identification number other than the NPI is necessary for the receiver to identify the provider.\nIf not required by this implementation guide, do not send."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "PER",
                "name": "Service Facility Contact Information",
                "purpose": "To identify a person or office to whom administrative communications should be directed",
                "requirement": "O",
                "maxUse": "1",
                "sequence": "2750",
                "notes": [
                    "Required for Property and Casualty claims when this information is different than the information provided in Loop ID-1000A Submitter EDI Contact Information PER Segment, and Loop ID-2010AA Billing Provider Contact Information PER segment and when deemed necessary by the submitter.\nIf not required by this implementation guide, do not send.",
                    "When the communication number represents a telephone number in the United States and other countries using the North American Dialing Plan (for voice, data, fax, etc.), the communication number must always include the area code and phone number using the format AAABBBCCCC where AAA is the area code, BBB is the telephone number prefix, and CCCC is the telephone number. Therefore, the following telephone number (555) 555-1234 would be represented as 5555551234. Do not submit long distance access numbers, such as \"1\", in the telephone number. Telephone extensions, when applicable, must be submitted in the next element immediately following the telephone number. When submitting telephone extensions, only submit the numeric extension. Do not include data that indicates an extension, such as \"ext\" or \"x-\"."
                ]
            },
            {
                "kind": "loop",
                "loopId": "2310D",
                "level": null,
                "requirement": "O",
                "repeat": "1",
                "sequence": "2500"
            },
            {
                "kind": "segment",
                "segmentId": "NM1",
                "name": "Supervising Provider Name",
                "purpose": "To supply the full name of an individual or organizational entity",
                "requirement": "M",
                "maxUse": "1",
                "sequence": "2500",
                "notes": [
                    "Required when the rendering provider is supervised by a physician. If not required by this implementation guide, do not send.",
                    "Information in Loop ID-2310 applies to the entire claim unless overridden on a service line by the presence of Loop ID-2420 with the same value in NM101."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "REF",
                "name": "Supervising Provider Secondary Identification",
                "purpose": "To specify identifying information",
                "requirement": "O",
                "maxUse": "4",
                "sequence": "2710",
                "notes": [
                    "Required prior to the mandated HIPAA National Provider Identifier (NPI) implementation date when an identification number other than the NPI is necessary for the receiver to identify the provider.\nOR\nRequired on or after the mandated NPI implementation date when the entity is not a Health Care provider (a.k.a. an atypical provider), and an identifier is necessary for the claims processor to identify the entity.\nIf not required by this implementation guide, do not send."
                ]
            },
            {
                "kind": "loop",
                "loopId": "2310E",
                "level": null,
                "requirement": "O",
                "repeat": "1",
                "sequence": "2500"
            },
            {
                "kind": "segment",
                "segmentId": "NM1",
                "name": "Ambulance Pick-up Location",
                "purpose": "To supply the full name of an individual or organizational entity",
                "requirement": "M",
                "maxUse": "1",
                "sequence": "2500",
                "notes": [
                    "Required when billing for ambulance or non-emergency transportation services. If not required by this implementation guide, do not send.",
                    "Information in Loop ID-2310 applies to the entire claim unless overridden on a service line by the presence of Loop ID-2420 with the same value in NM101."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "N3",
                "name": "Ambulance Pick-up Location Address",
                "purpose": "To specify the location of the named party",
                "requirement": "M",
                "maxUse": "1",
                "sequence": "2650",
                "notes": [
                    "If the ambulance pickup location is in an area where there are no street addresses, enter a description of where the service was rendered (for example, \"crossroad of State Road 34 and 45\" or \"Exit near Mile marker 265 on Interstate 80\".)"
                ]
            },
            {
                "kind": "segment",
                "segmentId": "N4",
                "name": "Ambulance Pick-up Location City, State, ZIP Code",
                "purpose": "To specify the geographic place of the named party",
                "requirement": "M",
                "maxUse": "1",
                "sequence": "2700"
            },
            {
                "kind": "loop",
                "loopId": "2310F",
                "level": null,
                "requirement": "O",
                "repeat": "1",
                "sequence": "2500"
            },
            {
                "kind": "segment",
                "segmentId": "NM1",
                "name": "Ambulance Drop-off Location",
                "purpose": "To supply the full name of an individual or organizational entity",
                "requirement": "M",
                "maxUse": "1",
                "sequence": "2500",
                "notes": [
                    "Required when billing for ambulance or non-emergency transportation services. If not required by this implementation guide, do not send.",
                    "Information in Loop ID-2310 applies to the entire claim unless overridden on a service line by the presence of Loop ID-2420 with the same value in NM101."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "N3",
                "name": "Ambulance Drop-off Location Address",
                "purpose": "To specify the location of the named party",
                "requirement": "M",
                "maxUse": "1",
                "sequence": "2650"
            },
            {
                "kind": "segment",
                "segmentId": "N4",
                "name": "Ambulance Drop-off Location City, State, ZIP Code",
                "purpose": "To specify the geographic place of the named party",
                "requirement": "M",
                "maxUse": "1",
                "sequence": "2700"
            },
            {
                "kind": "loop",
                "loopId": "2320",
                "level": null,
                "requirement": "O",
                "repeat": "10",
                "sequence": "2900"
            },
            {
                "kind": "segment",
                "segmentId": "SBR",
                "name": "Other Subscriber Information",
                "purpose": "To record information specific to the primary insured and the insurance carrier for that insured",
                "requirement": "M",
                "maxUse": "1",
                "sequence": "2900",
                "notes": [
                    "Required when other payers are known to potentially be involved in paying on this claim. If not required by this implementation guide, do not send.",
                    "All information contained in Loop ID-2320 applies only to the payer identified in Loop ID-2330B of this iteration of Loop ID-2320. It is specific only to that payer. If information for an additional payer is necessary, repeat Loop ID-2320 with its respective 2330 Loops.;",
                    "See Crosswalking COB Data Elements section for more information on handling COB in the 837."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "CAS",
                "name": "Claim Level Adjustments",
                "purpose": "To supply adjustment reason codes and amounts as needed for an entire claim or for a particular service within the claim being paid",
                "requirement": "O",
                "maxUse": "5",
                "sequence": "2950",
                "notes": [
                    "Required when the claim has been adjudicated by the payer identified in this loop, and the claim has claim level adjustment information. If not required by this implementation guide, do not send.",
                    "Submitters must use this CAS segment to report prior payers' claim level adjustments that cause the amount paid to differ from the amount originally charged.",
                    "Only one Group Code is allowed per CAS. If it is necessary to send more than one Group Code at the claim level, repeat the CAS segment.",
                    "Codes and associated amounts must come from either paper remittance  advice or 835s (Electronic Remittance Advice) received on the claim.  When the information originates from a paper remittance advice that does not use the standard Claim Adjustment Reason Codes, the paper values must be converted to standard Claim Adjustment Reason Codes.;",
                    "A single CAS segment contains six repetitions of the \"adjustment trio\" composed of adjustment reason code, adjustment amount, and adjustment quantity. These six adjustment trios are used to report up to six adjustments related to a particular Claim Adjustment Group Code (CAS01). The first non-zero adjustment is reported in the first adjustment trio (CAS02-CAS04). If there is a second non-zero adjustment, it is reported in the second adjustment trio (CAS05-CAS07), and so on through the sixth adjustment trio (CAS17-CAS19)."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "AMT",
                "name": "Coordination of Benefits (COB) Payer Paid Amount",
                "purpose": "To indicate the total monetary amount",
                "requirement": "O",
                "maxUse": "1",
                "sequence": "3000",
                "notes": [
                    "Required when the claim has been adjudicated by the payer identified in Loop ID-2330B of this loop.\nOR\nRequired when Loop ID-2010AC is present. In this case, the claim is a post payment recovery claim submitted by a subrogated Medicaid agency.\nIf not required by this implementation guide, do not send.;"
                ]
            },
            {
                "kind": "segment",
                "segmentId": "AMT",
                "name": "Coordination of Benefits (COB) Total Non-Covered Amount",
                "purpose": "To indicate the total monetary amount",
                "requirement": "O",
                "maxUse": "1",
                "sequence": "3000",
                "notes": [
                    "Required when the destination payer's cost avoidance policy allows providers to bypass claim submission to the otherwise prior payer identified in Loop ID-2330B. If not required by this implementation guide, do not send.",
                    "When this segment is used, the amount reported in AMT02 must equal the total claim charge amount reported in CLM02. Neither the prior payer paid AMT, nor any CAS segments are used as this claim has not been adjudicated by this payer."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "AMT",
                "name": "Remaining Patient Liability",
                "purpose": "To indicate the total monetary amount",
                "requirement": "O",
                "maxUse": "1",
                "sequence": "3000",
                "notes": [
                    "Required when the Other Payer identified in Loop ID-2330B (of this iteration of Loop ID-2320) has adjudicated this claim and provided claim level information only.\nOR\nRequired when the Other Payer identified in Loop ID-2330B (of this iteration of Loop ID-2320) has adjudicated this claim and the provider received a paper remittance advice and the provider does not have the ability to report line item information.\nIf not required by this implementation guide, do not send.",
                    "In the judgment of the provider, this is the remaining amount to be paid after adjudication by the Other Payer identified in Loop ID-2330B of this iteration of Loop ID-2320.",
                    "This segment is only used in provider submitted claims. It is not used in Payer-to-Payer Coordination of Benefits (COB).",
                    "This segment is not used if the line level (Loop ID-2430) Remaining Patient Liability AMT segment is used for this Other Payer."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "OI",
                "name": "Other Insurance Coverage Information",
                "purpose": "To specify information associated with other health insurance coverage",
                "requirement": "M",
                "maxUse": "1",
                "sequence": "3100",
                "notes": [
                    "All information contained in the OI segment applies only to the payer identified in Loop ID-2330B in this iteration of Loop ID-2320."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "MOA",
                "name": "Outpatient Adjudication Information",
                "purpose": "To convey claim-level data related to the adjudication of Medicare claims not related to an inpatient setting",
                "requirement": "O",
                "maxUse": "1",
                "sequence": "3200",
                "notes": [
                    "Required when outpatient adjudication information is reported in the remittance advice\nOR\nRequired when it is necessary to report remark codes.\nIf not required by this implementation guide, do not send."
                ]
            },
            {
                "kind": "loop",
                "loopId": "2330A",
                "level": null,
                "requirement": "M",
                "repeat": "1",
                "sequence": "3250"
            },
            {
                "kind": "segment",
                "segmentId": "NM1",
                "name": "Other Subscriber Name",
                "purpose": "To supply the full name of an individual or organizational entity",
                "requirement": "M",
                "maxUse": "1",
                "sequence": "3250",
                "notes": [
                    "If the patient can be uniquely identified to the Other Payer indicated  in this iteration of Loop ID-2320 by a unique Member Identification Number, then the patient is the subscriber or is considered to be the subscriber and is identified in this Other Subscriber's Name Loop ID-2330A.;",
                    "If the patient is a dependent of the subscriber for this other coverage and cannot be uniquely identified to the Other Payer indicated in this iteration of Loop ID-2320 by a unique Member Identification Number, then the subscriber for this other coverage is identified in this Other Subscriber's Name Loop ID-2330A.",
                    "See Crosswalking COB Data Elements section for more information on handling COB in the 837."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "N3",
                "name": "Other Subscriber Address",
                "purpose": "To specify the location of the named party",
                "requirement": "O",
                "maxUse": "1",
                "sequence": "3320",
                "notes": [
                    "Required when the information is available. If not required by this implementation guide, do not send."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "N4",
                "name": "Other Subscriber City, State, ZIP Code",
                "purpose": "To specify the geographic place of the named party",
                "requirement": "O",
                "maxUse": "1",
                "sequence": "3400",
                "notes": [
                    "Required when the information is available. If not required by this implementation guide, do not send."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "REF",
                "name": "Other Subscriber Secondary Identification",
                "purpose": "To specify identifying information",
                "requirement": "O",
                "maxUse": "1",
                "sequence": "3550",
                "notes": [
                    "Required when an additional identification number to that provided in NM109 of this loop is necessary for the claim processor to identify the entity. If not required by this implementation guide, do not send."
                ]
            },
            {
                "kind": "loop",
                "loopId": "2330B",
                "level": null,
                "requirement": "M",
                "repeat": "1",
                "sequence": "3250"
            },
            {
                "kind": "segment",
                "segmentId": "NM1",
                "name": "Other Payer Name",
                "purpose": "To supply the full name of an individual or organizational entity",
                "requirement": "M",
                "maxUse": "1",
                "sequence": "3250",
                "notes": [
                    "See Crosswalking COB Data Elements section for more information on handling COB in the 837."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "N3",
                "name": "Other Payer Address",
                "purpose": "To specify the location of the named party",
                "requirement": "O",
                "maxUse": "1",
                "sequence": "3320",
                "notes": [
                    "Required when the payer address is available and the submitter intends for the claim to be printed on paper at the next EDI location (for example, a clearinghouse). If not required by this implementation guide, do not send."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "N4",
                "name": "Other Payer City, State, ZIP Code",
                "purpose": "To specify the geographic place of the named party",
                "requirement": "O",
                "maxUse": "1",
                "sequence": "3400",
                "notes": [
                    "Required when the payer address is available and the submitter intends for the claim to be printed on paper at the next EDI location (for example, a clearinghouse). If not required by this implementation guide, do not send."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "DTP",
                "name": "Claim Check or Remittance Date",
                "purpose": "To specify any or all of a date, a time, or a time period",
                "requirement": "O",
                "maxUse": "1",
                "sequence": "3450",
                "notes": [
                    "Required when the payer identified in this loop has previously  adjudicated the claim and Loop ID-2430, Line Check or Remittance Date,  is not used. If not required by this implementation guide, do not send.;"
                ]
            },
            {
                "kind": "segment",
                "segmentId": "REF",
                "name": "Other Payer Secondary Identifier",
                "purpose": "To specify identifying information",
                "requirement": "O",
                "maxUse": "2",
                "sequence": "3550",
                "notes": [
                    "Required when an additional identification number to that provided in the NM109 of this loop is necessary to identify the entity.\nIf not required by this implementation guide, do not send."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "REF",
                "name": "Other Payer Prior Authorization Number",
                "purpose": "To specify identifying information",
                "requirement": "O",
                "maxUse": "1",
                "sequence": "3550",
                "notes": [
                    "Required when the payer identified in this loop has assigned a prior authorization number to this claim.\nIf not required by this implementation guide, do not send."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "REF",
                "name": "Other Payer Referral Number",
                "purpose": "To specify identifying information",
                "requirement": "O",
                "maxUse": "1",
                "sequence": "3550",
                "notes": [
                    "Required when the payer identified in this loop has assigned a referral number to this claim.\nIf not required by this implementation guide, do not send."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "REF",
                "name": "Other Payer Claim Adjustment Indicator",
                "purpose": "To specify identifying information",
                "requirement": "O",
                "maxUse": "1",
                "sequence": "3550",
                "notes": [
                    "Required when the claim is being sent in the payer-to-payer COB model, \nAND\nthe destination payer is secondary to the payer identified in this Loop ID-2330B, \nAND\nthe payer identified in this Loop ID-2330B has re-adjudicated the claim.\nIf not required by this implementation guide, do not send."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "REF",
                "name": "Other Payer Claim Control Number",
                "purpose": "To specify identifying information",
                "requirement": "O",
                "maxUse": "1",
                "sequence": "3550",
                "notes": [
                    "Required when it is necessary to identify the Other Payer's Claim Control Number in a payer-to-payer COB situation.\nOR\nRequired when the Other Payer's Claim Control Number is available.\nIf not required by this implementation guide, do not send."
                ]
            },
            {
                "kind": "loop",
                "loopId": "2330C",
                "level": null,
                "requirement": "O",
                "repeat": "2",
                "sequence": "3250"
            },
            {
                "kind": "segment",
                "segmentId": "NM1",
                "name": "Other Payer Referring Provider",
                "purpose": "To supply the full name of an individual or organizational entity",
                "requirement": "M",
                "maxUse": "1",
                "sequence": "3250",
                "notes": [
                    "See Crosswalking COB Data Elements section for more information on handling COB in the 837.",
                    "Required prior to the mandated implementation of the HIPAA National Provider Identifier (NPI) rule when the provider in the corresponding Loop ID-2310 is sent and one or more additional payer-specific provider identification numbers are required by this non-destination payer (Loop ID-2330B) to identify the provider.\nOR\nRequired after the mandated implementation of the NPI rule for providers who are not Health Care Providers when the provider is sent in the corresponding Loop ID-2310 and one or more additional payer-specific provider identification numbers are required by this non-destination payer (Loop ID-2330B) to identify the provider.\nIf not required by this implementation guide, do not send."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "REF",
                "name": "Other Payer Referring Provider Secondary Identification",
                "purpose": "To specify identifying information",
                "requirement": "M",
                "maxUse": "3",
                "sequence": "3550",
                "notes": [
                    "Non-destination (COB) payer's provider identification number(s).",
                    "See Crosswalking COB Data Elements section for more information on handling COB in the 837."
                ]
            },
            {
                "kind": "loop",
                "loopId": "2330D",
                "level": null,
                "requirement": "O",
                "repeat": "1",
                "sequence": "3250"
            },
            {
                "kind": "segment",
                "segmentId": "NM1",
                "name": "Other Payer Rendering Provider",
                "purpose": "To supply the full name of an individual or organizational entity",
                "requirement": "M",
                "maxUse": "1",
                "sequence": "3250",
                "notes": [
                    "See Crosswalking COB Data Elements section for more information on handling COB in the 837.",
                    "Required prior to the mandated implementation of the HIPAA National Provider Identifier (NPI) rule when the provider in the corresponding Loop ID-2310 is sent and one or more additional payer-specific provider identification numbers are required by this non-destination payer (Loop ID-2330B) to identify the provider.\nOR\nRequired after the mandated implementation of the NPI rule for providers who are not Health Care Providers when the provider is sent in the corresponding Loop ID-2310 and one or more additional payer-specific provider identification numbers are required by this non-destination payer (Loop ID-2330B) to identify the provider.\nIf not required by this implementation guide, do not send."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "REF",
                "name": "Other Payer Rendering Provider Secondary Identification",
                "purpose": "To specify identifying information",
                "requirement": "M",
                "maxUse": "3",
                "sequence": "3550",
                "notes": [
                    "Required when an additional identification number to that provided in NM109 of this loop is necessary for the claim processor to identify the entity. If not required by this implementation guide, do not send.",
                    "See Crosswalking COB Data Elements section for more information on handling COB in the 837."
                ]
            },
            {
                "kind": "loop",
                "loopId": "2330E",
                "level": null,
                "requirement": "O",
                "repeat": "1",
                "sequence": "3250"
            },
            {
                "kind": "segment",
                "segmentId": "NM1",
                "name": "Other Payer Service Facility Location",
                "purpose": "To supply the full name of an individual or organizational entity",
                "requirement": "M",
                "maxUse": "1",
                "sequence": "3250",
                "notes": [
                    "See Crosswalking COB Data Elements section for more information on handling COB in the 837.",
                    "Required prior to the mandated implementation of the HIPAA National Provider Identifier (NPI) rule when the provider in the corresponding Loop ID-2310 is sent and one or more additional payer-specific provider identification numbers are required by this non-destination payer (Loop ID-2330B) to identify the provider.\nOR\nRequired after the mandated implementation of the NPI rule for providers who are not Health Care Providers when the provider is sent in the corresponding Loop ID-2310 and one or more additional payer-specific provider identification numbers are required by this non-destination payer (Loop ID-2330B) to identify the provider.\nIf not required by this implementation guide, do not send."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "REF",
                "name": "Other Payer Service Facility Location Secondary Identification",
                "purpose": "To specify identifying information",
                "requirement": "M",
                "maxUse": "3",
                "sequence": "3550"
            },
            {
                "kind": "loop",
                "loopId": "2330F",
                "level": null,
                "requirement": "O",
                "repeat": "1",
                "sequence": "3250"
            },
            {
                "kind": "segment",
                "segmentId": "NM1",
                "name": "Other Payer Supervising Provider",
                "purpose": "To supply the full name of an individual or organizational entity",
                "requirement": "M",
                "maxUse": "1",
                "sequence": "3250",
                "notes": [
                    "See Crosswalking COB Data Elements section for more information on handling COB in the 837.",
                    "Required prior to the mandated implementation of the HIPAA National Provider Identifier (NPI) rule when the provider in the corresponding Loop ID-2310 is sent and one or more additional payer-specific provider identification numbers are required by this non-destination payer (Loop ID-2330B) to identify the provider.\nOR\nRequired after the mandated implementation of the NPI rule for providers who are not Health Care Providers when the provider is sent in the corresponding Loop ID-2310 and one or more additional payer-specific provider identification numbers are required by this non-destination payer (Loop ID-2330B) to identify the provider.\nIf not required by this implementation guide, do not send."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "REF",
                "name": "Other Payer Supervising Provider Secondary Identification",
                "purpose": "To specify identifying information",
                "requirement": "M",
                "maxUse": "3",
                "sequence": "3550"
            },
            {
                "kind": "loop",
                "loopId": "2330G",
                "level": null,
                "requirement": "O",
                "repeat": "1",
                "sequence": "3250"
            },
            {
                "kind": "segment",
                "segmentId": "NM1",
                "name": "Other Payer Billing Provider",
                "purpose": "To supply the full name of an individual or organizational entity",
                "requirement": "M",
                "maxUse": "1",
                "sequence": "3250",
                "notes": [
                    "Required prior to the mandated implementation of the HIPAA National Provider Identifier (NPI) rule when the provider in the corresponding Loop ID-2310 is sent and one or more additional payer-specific provider identification numbers are required by this non-destination payer (Loop ID-2330B) to identify the provider.\nOR\nRequired after the mandated implementation of the NPI rule for providers who are not Health Care Providers when the provider is sent in the corresponding Loop ID-2310 and one or more additional payer-specific provider identification numbers are required by this non-destination payer (Loop ID-2330B) to identify the provider.\nIf not required by this implementation guide, do not send.",
                    "See Crosswalking COB Data Elements section for more information on handling COB in the 837."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "REF",
                "name": "Other Payer Billing Provider Secondary Identification",
                "purpose": "To specify identifying information",
                "requirement": "M",
                "maxUse": "2",
                "sequence": "3550",
                "notes": [
                    "See Crosswalking COB Data Elements section for more information on handling COB in the 837."
                ]
            },
            {
                "kind": "loop",
                "loopId": "2400",
                "level": null,
                "requirement": "M",
                "repeat": "50",
                "sequence": "3650"
            },
            {
                "kind": "segment",
                "segmentId": "LX",
                "name": "Service Line Number",
                "purpose": "To reference a line number in a transaction set",
                "requirement": "M",
                "maxUse": "1",
                "sequence": "3650",
                "notes": [
                    "The LX functions as a line counter.",
                    "The Service Line LX segment must begin with one and is incremented by one for each additional service line of a claim.",
                    "LX01 is used to indicate bundling in SVD06 in the Line Item Adjudication loop. See Section 1.4.1.2 for more information on bundling and unbundling."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "SV1",
                "name": "Professional Service",
                "purpose": "To specify the service line item detail for a health care professional",
                "requirement": "M",
                "maxUse": "1",
                "sequence": "3700"
            },
            {
                "kind": "segment",
                "segmentId": "SV5",
                "name": "Durable Medical Equipment Service",
                "purpose": "To specify the claim service detail for durable medical equipment",
                "requirement": "O",
                "maxUse": "1",
                "sequence": "4000",
                "notes": [
                    "Required when necessary to report both the rental and purchase price information for durable medical equipment. This is not used for claims where the provider is reporting only the rental price or only the purchase price. If not required by this implementation guide, do not send."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "PWK",
                "name": "Line Supplemental Information",
                "purpose": "To identify the type or transmission or both of paperwork or supporting information",
                "requirement": "O",
                "maxUse": "10",
                "sequence": "4200",
                "notes": [
                    "Required when there is a paper attachment following this claim.\nOR\nRequired when attachments are sent electronically (PWK02 = EL) but are transmitted in another functional group (for example, 275) rather than by paper. PWK06 is then used to identify the attached electronic documentation. The number in PWK06 is carried in the TRN of the electronic attachment.\nOR\nRequired when the provider deems it necessary to identify additional information that is being held at the provider's office and is available upon request by the payer (or appropriate entity), but the information is not being submitted with the claim. Use the value of \"AA\" in PWK02 to convey this specific use of the PWK segment.\nIf not required by this implementation guide, do not send."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "PWK",
                "name": "Durable Medical Equipment Certificate of Medical Necessity Indicator",
                "purpose": "To identify the type or transmission or both of paperwork or supporting information",
                "requirement": "O",
                "maxUse": "1",
                "sequence": "4200",
                "notes": [
                    "Required on claims that include a Durable Medical Equipment Regional Carrier (DMERC) Certificate of Medical Necessity (CMN). If not required by this implementation guide, do not send.;"
                ]
            },
            {
                "kind": "segment",
                "segmentId": "CR1",
                "name": "Ambulance Transport Information",
                "purpose": "To supply information related to the ambulance service rendered to a patient",
                "requirement": "O",
                "maxUse": "1",
                "sequence": "4250",
                "notes": [
                    "Required on ambulance transport services when the information applicable to any one of the segment's elements is different than the information reported in the CR1 at the claim level (Loop ID-2300). If not required by this implementation guide, do not send."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "CR3",
                "name": "Durable Medical Equipment Certification",
                "purpose": "To supply information regarding a physician's certification for durable medical equipment",
                "requirement": "O",
                "maxUse": "1",
                "sequence": "4350",
                "notes": [
                    "Required when a Durable Medical Equipment Regional Carrier Certificate of Medical Necessity (DMERC CMN) or a DMERC Information Form (DIF) or Oxygen Therapy Certification is included on this service line.\nIf not required by this implementation guide, do not send."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "CRC",
                "name": "Ambulance Certification",
                "purpose": "To supply information on conditions",
                "requirement": "O",
                "maxUse": "3",
                "sequence": "4500",
                "notes": [
                    "The maximum number of CRC segments which can occur per Loop ID-2400 is 3. Submitters are free to mix and match the three types of service line level CRC segments shown in this implementation guide to meet their billing or reporting needs but no more than a total of 3 CRC segments per Loop ID-2400 are allowed.",
                    "Required on ambulance transport services when the information applicable to any one of the segment's elements is different than the information reported in the Ambulance Certification CRC at the claim level (Loop ID-2300). If not required by this implementation guide, do not send."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "CRC",
                "name": "Hospice Employee Indicator",
                "purpose": "To supply information on conditions",
                "requirement": "O",
                "maxUse": "1",
                "sequence": "4500",
                "notes": [
                    "Required on all Medicare claims involving physician services to hospice patients. If not required by this implementation guide, do not send.",
                    "The maximum number of CRC segments which can occur per Loop ID-2400 is 3. Submitters are free to mix and match the three types of service line level CRC segments shown in this implementation guide to meet their billing or reporting needs but no more than a total of 3 CRC segments per Loop ID-2400 are allowed.",
                    "The example shows the method used to indicate whether the rendering provider is an employee of the hospice."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "CRC",
                "name": "Condition Indicator/Durable Medical Equipment",
                "purpose": "To supply information on conditions",
                "requirement": "O",
                "maxUse": "1",
                "sequence": "4500",
                "notes": [
                    "Required when a Durable Medical Equipment Regional Carrier Certificate of Medical Necessity (DMERC CMN) or a DMERC Information Form (DIF), or Oxygen Therapy Certification is included on this service line and the information is necessary for adjudication.\nIf not required by this implementation guide, do not send.",
                    "The maximum number of CRC segments which can occur per Loop ID-2400 is 3. Submitters are free to mix and match the three types of service line level CRC segments shown in this implementation guide to meet their billing or reporting needs but no more than a total of 3 CRC segments per Loop ID-2400 are allowed.",
                    "The first example shows a case where an item billed was not a replacement item."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "DTP",
                "name": "Date - Service Date",
                "purpose": "To specify any or all of a date, a time, or a time period",
                "requirement": "M",
                "maxUse": "1",
                "sequence": "4550",
                "notes": [
                    "In cases where a drug is being billed on a service line, date range may be used to indicate drug duration for which the drug supply will be used by the patient. The difference in dates, including both the begin and end dates, are the days supply of the drug. Example: 20000101 - 20000107 (1/1/00 to 1/7/00) is used for a 7 day supply where the first day of the drug used by the patient is 1/1/00. In the event a drug is administered on less than a daily basis (for example, every other day) the date range would include the entire period during which the drug was supplied, including the last day the drug was used. Example: 20000101 - 20000108 (1/1/00 to 1/8/00) is used for an 8 days supply where the prescription is written for Q48 (every 48 hours), four doses of the drug are dispensed and the first dose is used on 1/1/00."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "DTP",
                "name": "Date - Prescription Date",
                "purpose": "To specify any or all of a date, a time, or a time period",
                "requirement": "O",
                "maxUse": "1",
                "sequence": "4550",
                "notes": [
                    "Required when a drug is billed for this line and a prescription was written (or otherwise communicated by the prescriber if not written). If not required by this implementation guide, do not send."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "DTP",
                "name": "DATE - Certification Revision/Recertification Date",
                "purpose": "To specify any or all of a date, a time, or a time period",
                "requirement": "O",
                "maxUse": "1",
                "sequence": "4550",
                "notes": [
                    "Required when CR301 (DMERC Certification) = \"R\" or \"S\". If not required by this implementation guide, do not send."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "DTP",
                "name": "Date - Begin Therapy Date",
                "purpose": "To specify any or all of a date, a time, or a time period",
                "requirement": "O",
                "maxUse": "1",
                "sequence": "4550",
                "notes": [
                    "Required when a Durable Medical Equipment Regional Carrier Certificate of Medical Necessity (DMERC CMN) or DMERC Information Form (DIF), or Oxygen Therapy Certification is included on this service line. If not required by this implementation guide, do not send."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "DTP",
                "name": "Date - Last Certification Date",
                "purpose": "To specify any or all of a date, a time, or a time period",
                "requirement": "O",
                "maxUse": "1",
                "sequence": "4550",
                "notes": [
                    "Required when a Durable Medical Equipment Regional Carrier Certificate of Medical Necessity (DMERC CMN), DMERC Information Form (DIF), or Oxygen Therapy Certification is included on this service line. If not required by this implementation guide, do not send.",
                    "This is the date the ordering physician signed the CMN or Oxygen Therapy Certification, or the date the supplier signed the DMERC Information Form (DIF)."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "DTP",
                "name": "Date - Last Seen Date",
                "purpose": "To specify any or all of a date, a time, or a time period",
                "requirement": "O",
                "maxUse": "1",
                "sequence": "4550",
                "notes": [
                    "Required when a claim involves physician services for routine foot care; and is different than the date listed at the claim  level and is known to impact the payer's adjudication process. If not required by this implementation guide, do not send.;"
                ]
            },
            {
                "kind": "segment",
                "segmentId": "DTP",
                "name": "Date - Test Date",
                "purpose": "To specify any or all of a date, a time, or a time period",
                "requirement": "O",
                "maxUse": "2",
                "sequence": "4550",
                "notes": [
                    "Required on initial EPO claims service lines for dialysis patients when test results are being billed or reported. If not required by this implementation guide, do not send."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "DTP",
                "name": "Date - Shipped Date",
                "purpose": "To specify any or all of a date, a time, or a time period",
                "requirement": "O",
                "maxUse": "1",
                "sequence": "4550",
                "notes": [
                    "Required when billing or reporting shipped products. If not required by this implementation guide, do not send."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "DTP",
                "name": "Date - Last X-ray Date",
                "purpose": "To specify any or all of a date, a time, or a time period",
                "requirement": "O",
                "maxUse": "1",
                "sequence": "4550",
                "notes": [
                    "Required when claim involves spinal manipulation and an x-ray was taken and is different than information at the claim level (Loop ID-2300). If not required by this implementation guide, do not send."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "DTP",
                "name": "Date - Initial Treatment Date",
                "purpose": "To specify any or all of a date, a time, or a time period",
                "requirement": "O",
                "maxUse": "1",
                "sequence": "4550",
                "notes": [
                    "Required when the Initial Treatment Date is known to impact adjudication for claims involving spinal manipulation, physcial therapy, occupational therapy, or speech language pathology and when different from what is reported at the claim level. If not required by this implementation guide, do not send."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "QTY",
                "name": "Ambulance Patient Count",
                "purpose": "To specify quantity information",
                "requirement": "O",
                "maxUse": "1",
                "sequence": "4600",
                "notes": [
                    "Required when more than one patient is transported in the same vehicle for Ambulance or non-emergency transportation services. If not required by this implementation guide, do not send.",
                    "The QTY02 is the only place to report the number of patients when there are multiple patients transported."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "QTY",
                "name": "Obstetric Anesthesia Additional Units",
                "purpose": "To specify quantity information",
                "requirement": "O",
                "maxUse": "1",
                "sequence": "4600",
                "notes": [
                    "Required in conjunction with anesthesia for obstetric services when the anesthesia provider chooses to report additional complexity beyond the normal services reflected by the procedure base units and anesthesia time.\nIf not required by this implementation guide, do not send."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "MEA",
                "name": "Test Result",
                "purpose": "To specify physical measurements or counts, including dimensions, tolerances, variances, and weights\n\n(See Figures Appendix for example of use of C001)",
                "requirement": "O",
                "maxUse": "5",
                "sequence": "4620",
                "notes": [
                    "Required on Dialysis related service lines for ESRD. Use R1, R2, R3, or R4 to qualify the Hemoglobin, Hematocrit, Epoetin Starting Dosage, and Creatinine test results. \nOR\n Required on DMERC service lines to report the Patient's Height from the Certificate of Medical Necessity (CMN). Use HT qualifier.\nIf not required by this implementation guide, do not send."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "CN1",
                "name": "Contract Information",
                "purpose": "To specify basic data about the contract or contract line item",
                "requirement": "O",
                "maxUse": "1",
                "sequence": "4650",
                "notes": [
                    "The developers of this implementation guide note that the CN1 segment is for use only for post-adjudicated claims, which do not meet the definition of a health care claim under HIPAA. Consequently, at the time of this writing, the CN1 segment is for non-HIPAA use only.",
                    "Required when the submitter is contractually obligated to supply this information on post-adjudicated claims. If not required by this implementation guide, do not send."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "REF",
                "name": "Repriced Line Item Reference Number",
                "purpose": "To specify identifying information",
                "requirement": "O",
                "maxUse": "1",
                "sequence": "4700",
                "notes": [
                    "Required when a repricing (pricing) organization needs to have an identifying number on the service line in their submission to their payer organization. This segment is not completed by providers. If not required by this implementation guide, do not send."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "REF",
                "name": "Adjusted Repriced Line Item Reference Number",
                "purpose": "To specify identifying information",
                "requirement": "O",
                "maxUse": "1",
                "sequence": "4700",
                "notes": [
                    "Required when a repricing (pricing) organization needs to have an identifying number on an adjusted service line in their submission to their payer organization. This segment is not completed by providers. If not required by this implementation guide, do not send."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "REF",
                "name": "Prior Authorization",
                "purpose": "To specify identifying information",
                "requirement": "O",
                "maxUse": "5",
                "sequence": "4700",
                "notes": [
                    "Required when service line involved a prior authorization number that is different than the number reported at the claim level (Loop ID-2300).\nIf not required by this implementation guide, do not send.",
                    "When it is necessary to report one or more non-destination payer Prior Authorization Numbers, the composite data element in REF04 is used to identify the payer which assigned this number."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "REF",
                "name": "Line Item Control Number",
                "purpose": "To specify identifying information",
                "requirement": "O",
                "maxUse": "1",
                "sequence": "4700",
                "notes": [
                    "Required when the submitter needs a line item control number for subsequent communications to or from the payer. If not required by this implementation guide, do not send.",
                    "The line item control number must be unique within a patient control number (CLM01). Payers are required to return this number in the remittance advice transaction (835) if the provider sends it to them in the 837 and adjudication is based upon line item detail regardless of whether bundling or unbundling has occurred.",
                    "Submitters are STRONGLY encouraged to routinely send a unique line item control number on all service lines, particularly if the submitter automatically posts their remittance advice. Submitting a unique line item control number allows the capability to automatically post by service line."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "REF",
                "name": "Mammography Certification Number",
                "purpose": "To specify identifying information",
                "requirement": "O",
                "maxUse": "1",
                "sequence": "4700",
                "notes": [
                    "Required when mammography services are rendered by a certified mammography provider and the mammography certification number is different than that sent in Loop ID-2300. If not required by this implementation guide, do not send."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "REF",
                "name": "Clinical Laboratory Improvement Amendment (CLIA) Number",
                "purpose": "To specify identifying information",
                "requirement": "O",
                "maxUse": "1",
                "sequence": "4700",
                "notes": [
                    "Required for all CLIA certified facilities performing CLIA covered laboratory services and the number is different than the CLIA number reported at the claim level (Loop ID-2300). If not required by this implementation guide, do not send.;"
                ]
            },
            {
                "kind": "segment",
                "segmentId": "REF",
                "name": "Referring Clinical Laboratory Improvement Amendment (CLIA) Facility Identification",
                "purpose": "To specify identifying information",
                "requirement": "O",
                "maxUse": "1",
                "sequence": "4700",
                "notes": [
                    "Required for claims for any laboratory that referred tests to another laboratory covered by the CLIA Act that is billed on this line. If not required by this implementation guide, do not send."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "REF",
                "name": "Immunization Batch Number",
                "purpose": "To specify identifying information",
                "requirement": "O",
                "maxUse": "1",
                "sequence": "4700",
                "notes": [
                    "Required when mandated by state or federal law or regulations to report an Immunization Batch Number. If not required by this implementation guide, do not send."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "REF",
                "name": "Referral Number",
                "purpose": "To specify identifying information",
                "requirement": "O",
                "maxUse": "5",
                "sequence": "4700",
                "notes": [
                    "Required when this service line involved a referral number that is different than the number reported at the claim level (Loop-ID 2300).\nIf not required by this implementation guide, do not send.",
                    "When it is necessary to report one or more non-destination payer Referral Numbers, the composite data element in REF04 is used to identify the payer which assigned this referral number."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "AMT",
                "name": "Sales Tax Amount",
                "purpose": "To indicate the total monetary amount",
                "requirement": "O",
                "maxUse": "1",
                "sequence": "4750",
                "notes": [
                    "Required when sales tax applies to the service line and the submitter is required to report that information to the receiver. If not required by this implementation guide, do not send.",
                    "When reporting the Sales Tax Amount (AMT02), the amount reported in the Line Item Charge Amount (SV102) for this service line must include the amount reported in the Sales Tax Amount."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "AMT",
                "name": "Postage Claimed Amount",
                "purpose": "To indicate the total monetary amount",
                "requirement": "O",
                "maxUse": "1",
                "sequence": "4750",
                "notes": [
                    "Required when service line charge (SV102) includes postage amount claimed in this service line. If not required by this implementation guide, do not send.",
                    "When reporting the Postage Claimed Amount (AMT02), the amount reported in the Line Item Charge Amount (SV102) for this service line must include the amount reported in the Postage Claimed Amount."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "K3",
                "name": "File Information",
                "purpose": "To transmit a fixed-format record or matrix contents",
                "requirement": "O",
                "maxUse": "10",
                "sequence": "4800",
                "notes": [
                    "Required when ALL of the following conditions are met:\n-  A regulatory agency concludes it must use the K3 to meet an emergency\n legislative requirement;\n-  The administering regulatory agency or other state organization has\n completed each one of the following steps:\n  contacted the X12N workgroup, \n  requested a review of the K3 data requirement to ensure there is not\n   an existing method within the implementation guide to meet this\n   requirement\n-  X12N determines that there is no method to meet the requirement.\nIf not required by this implementation guide, do not send.",
                    "At the time of publication of this implementation, K3 segments have no specific use. The K3 segment is expected to be used only when necessary to meet the unexpected data requirement of a legislative authority. Before this segment can be used : \n- The X12N Health Care Claim workgroup must conclude there is no other available option in the implementation guide to meet the emergency legislative requirement.\n- The requestor must submit a proposal for approval accompanied by the relevant business documentation to the X12N Health Care Claim workgroup chairs and receive approval for the request.\nUpon review of the request, X12N will issue an approval or denial decision to the requesting entity. Approved usage(s) of the K3 segment will be reviewed by the X12N Health Care Claim workgroup to develop a permanent change to include the business case in future transaction implementations.",
                    "Only when all of the requirements above have been met, may the regulatory agency require the temporary use of the K3 segment.",
                    "X12N will submit the necessary data maintenance and refer the request to the appropriate data content committee(s)."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "NTE",
                "name": "Line Note",
                "purpose": "To transmit information in a free-form format, if necessary, for comment or special instruction",
                "requirement": "O",
                "maxUse": "1",
                "sequence": "4850",
                "notes": [
                    "Required when in the judgment of the provider, the information is needed to substantiate the medical treatment and is not supported elsewhere within the claim data set.\nIf not required by this implementation guide, do not send.",
                    "Use SV101-7 to describe non-specific procedure codes. Do not use this NTE Segment to describe a non-specific procedure code. If an NDC code is reported in Loop 2410, do not use this segment for a description of the procedure code. The NDC in loop 2410 will provide the description."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "NTE",
                "name": "Third Party Organization Notes",
                "purpose": "To transmit information in a free-form format, if necessary, for comment or special instruction",
                "requirement": "O",
                "maxUse": "1",
                "sequence": "4850",
                "notes": [
                    "Required when the TPO/repricer needs to forward additional information to the payer. This segment is not completed by providers. If not required by this implementation guide, do not send."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "PS1",
                "name": "Purchased Service Information",
                "purpose": "To specify the information about services that are purchased",
                "requirement": "O",
                "maxUse": "1",
                "sequence": "4880",
                "notes": [
                    "Required on non-vision service lines when adjudication is known to be impacted by the charge amount for services purchased from another source.\nOR\nRequired on vision service lines when adjudication is known to be impacted by the acquisition cost of lenses.\nIf not required by this implementation guide, do not send."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "HCP",
                "name": "Line Pricing/Repricing Information",
                "purpose": "To specify pricing or repricing information about a health care claim or line item",
                "requirement": "O",
                "maxUse": "1",
                "sequence": "4920",
                "notes": [
                    "This information is specific to the destination payer reported in Loop ID-2010BB.",
                    "For capitated encounters, pricing or repricing information usually is not applicable and is provided to qualify other information within the claim.",
                    "Required when this information is deemed necessary by the repricer. The segment is not completed by providers. The information is completed by repricers only. If not required by this implementation guide, do not send."
                ]
            },
            {
                "kind": "loop",
                "loopId": "2410",
                "level": null,
                "requirement": "O",
                "repeat": "1",
                "sequence": "4930"
            },
            {
                "kind": "segment",
                "segmentId": "LIN",
                "name": "Drug Identification",
                "purpose": "To specify basic item identification data",
                "requirement": "M",
                "maxUse": "1",
                "sequence": "4930",
                "notes": [
                    "Required when government regulation mandates that prescribed drugs and biologics are reported with NDC numbers.\nOR\nRequired when the provider or submitter chooses to report NDC numbers to enhance the claim reporting or adjudication processes.\nOR\nRequired when an HHS approved pilot project specifies reporting of Universal Product Number (UPN) by parties registered in the pilot and their trading partners.\nOR\nRequired when government regulation mandates that medical and surgical supplies are reported with UPN's.\n\nIf not required by this implementation guide, do not send.",
                    "Drugs and biologics reported in this segment are a further specification of service(s) described in the SV1 segment of this Service Line Loop ID-2400."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "CTP",
                "name": "Drug Quantity",
                "purpose": "To specify pricing information",
                "requirement": "M",
                "maxUse": "1",
                "sequence": "4940"
            },
            {
                "kind": "segment",
                "segmentId": "REF",
                "name": "Prescription or Compound Drug Association Number",
                "purpose": "To specify identifying information",
                "requirement": "O",
                "maxUse": "1",
                "sequence": "4950",
                "notes": [
                    "Required when dispensing of the drug has been done with an assigned prescription number.\nOR\nRequired when the provided medication involves the compounding of two or more drugs being reported and there is no prescription number.\nIf not required by this implementation guide, do not send.",
                    "In cases where a compound drug is being billed, the components of the compound will all have the same prescription number. Payers receiving the claim can relate all the components by matching the prescription number.",
                    "For cases where the drug is provided without a prescription (for example, from a physician's office), the value provided in this segment is a \"link sequence number\". The link sequence number is a provider assigned number that is unique to this claim. Its purpose is to enable the receiver to piece together the components of the compound."
                ]
            },
            {
                "kind": "loop",
                "loopId": "2420A",
                "level": null,
                "requirement": "O",
                "repeat": "1",
                "sequence": "5000"
            },
            {
                "kind": "segment",
                "segmentId": "NM1",
                "name": "Rendering Provider Name",
                "purpose": "To supply the full name of an individual or organizational entity",
                "requirement": "M",
                "maxUse": "1",
                "sequence": "5000",
                "notes": [
                    "Used for all types of rendering providers including laboratories. The Rendering Provider is the person or company (laboratory or other facility) who rendered the care. In the case where a substitute provider (locum tenens) was used, enter that provider's information here.",
                    "Required when the Rendering Provider NM1 information is different than that carried in the Loop ID-2310B Rendering Provider.\nOR\nRequired  when Loop ID-2310B Rendering Provider is not used AND this particular line item has different Rendering Provider information than that which is carried in Loop ID-2010AA Billing Provider.\nIf not required by this implementation guide, do not send.;"
                ]
            },
            {
                "kind": "segment",
                "segmentId": "PRV",
                "name": "Rendering Provider Specialty Information",
                "purpose": "To specify the identifying characteristics of a provider",
                "requirement": "O",
                "maxUse": "1",
                "sequence": "5050",
                "notes": [
                    "Required when adjudication is known to be impacted by the provider taxonomy code. If not required by this implementation guide, do not send."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "REF",
                "name": "Rendering Provider Secondary Identification",
                "purpose": "To specify identifying information",
                "requirement": "O",
                "maxUse": "20",
                "sequence": "5250",
                "notes": [
                    "Required prior to the mandated HIPAA National Provider Identifier (NPI) implementation date when an identification number other than the NPI is necessary for the receiver to identify the provider.\nOR\nRequired on or after the mandated NPI Implementation Date when NM109 in this loop is not used and an identification number other than the NPI is necessary for the receiver to identify the provider.\nIf not required by this implementation guide, do not send.",
                    "When it is necessary to report one or more non-destination payer Secondary Identifiers, the composite data element in REF04 is used to identify the payer who assigned this identifier."
                ]
            },
            {
                "kind": "loop",
                "loopId": "2420B",
                "level": null,
                "requirement": "O",
                "repeat": "1",
                "sequence": "5000"
            },
            {
                "kind": "segment",
                "segmentId": "NM1",
                "name": "Purchased Service Provider Name",
                "purpose": "To supply the full name of an individual or organizational entity",
                "requirement": "M",
                "maxUse": "1",
                "sequence": "5000",
                "notes": [
                    "Required when the service reported in this line item is a purchased service. If not required by this implementation guide, do not send.",
                    "Purchased services are situations where, for example, a physician purchases a diagnostic exam from an outside entity. Purchased services do not include substitute (locum tenens) provider situations."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "REF",
                "name": "Purchased Service Provider Secondary Identification",
                "purpose": "To specify identifying information",
                "requirement": "O",
                "maxUse": "20",
                "sequence": "5250",
                "notes": [
                    "Required prior to the mandated HIPAA National Provider Identifier (NPI) implementation date when an identification number other than the NPI is necessary for the receiver to identify the provider.\nOR\nRequired on or after the mandated NPI Implementation Date when NM109 in this loop is not used and an identification number other than the NPI is necessary for the receiver to identify the provider.\nIf not required by this implementation guide, do not send.",
                    "When it is necessary to report one or more non-destination payer Secondary Identifiers, the composite data element in REF04 is used to identify the payer who assigned this identifier."
                ]
            },
            {
                "kind": "loop",
                "loopId": "2420C",
                "level": null,
                "requirement": "O",
                "repeat": "1",
                "sequence": "5000"
            },
            {
                "kind": "segment",
                "segmentId": "NM1",
                "name": "Service Facility Location Name",
                "purpose": "To supply the full name of an individual or organizational entity",
                "requirement": "M",
                "maxUse": "1",
                "sequence": "5000",
                "notes": [
                    "When an organization health care provider's NPI is provided to identify the Service Location, the organization health care provider must be external to the entity identified as the Billing Provider (for example, reference lab). It is not permissible to report an organization health care provider NPI as the Service Location if the entity being identified is a component (for example, subpart) of the Billing Provider. In that case, the subpart must be the Billing Provider.",
                    "Required when the location of health care service for this service line is different than that carried in Loop ID-2010AA Billing Provider or Loop ID-2310C Service Facility Location. If not required by this implementation guide, do not send.",
                    "The purpose of this loop is to identify specifically where the service was rendered. When reporting ambulance services, do not use this loop. Use the pick-up (2420G) and drop-off location (2420H) loops elsewhere in this transaction.;"
                ]
            },
            {
                "kind": "segment",
                "segmentId": "N3",
                "name": "Service Facility Location Address",
                "purpose": "To specify the location of the named party",
                "requirement": "M",
                "maxUse": "1",
                "sequence": "5140",
                "notes": [
                    "If service facility location is in an area where there are no street addresses, enter a description of where the service was rendered (for example, \"crossroad of State Road 34 and 45\" or \"Exit near Mile marker 265 on Interstate 80\".)"
                ]
            },
            {
                "kind": "segment",
                "segmentId": "N4",
                "name": "Service Facility Location City, State, ZIP Code",
                "purpose": "To specify the geographic place of the named party",
                "requirement": "M",
                "maxUse": "1",
                "sequence": "5200"
            },
            {
                "kind": "segment",
                "segmentId": "REF",
                "name": "Service Facility Location Secondary Identification",
                "purpose": "To specify identifying information",
                "requirement": "O",
                "maxUse": "3",
                "sequence": "5250",
                "notes": [
                    "When it is necessary to report one or more non-destination payer Secondary Identifiers, the composite data element in REF04 is used to identify the payer who assigned this identifier.",
                    "Required prior to the mandated HIPAA National Provider Identifier (NPI) implementation date when an identification number other than the NPI is necessary for the receiver to identify the provider.\nOR\nRequired on or after the mandated NPI implementation date when the entity is not a Health Care provider (a.k.a. an atypical provider), and an identifier is necessary for the claims processor to identify the entity.\nIf not required by this implementation guide, do not send."
                ]
            },
            {
                "kind": "loop",
                "loopId": "2420D",
                "level": null,
                "requirement": "O",
                "repeat": "1",
                "sequence": "5000"
            },
            {
                "kind": "segment",
                "segmentId": "NM1",
                "name": "Supervising Provider Name",
                "purpose": "To supply the full name of an individual or organizational entity",
                "requirement": "M",
                "maxUse": "1",
                "sequence": "5000",
                "notes": [
                    "Required when the rendering provider is supervised by a physician and the supervising physician is different than that listed at the claim level for this service line. If not required by this implementation guide, do not send."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "REF",
                "name": "Supervising Provider Secondary Identification",
                "purpose": "To specify identifying information",
                "requirement": "O",
                "maxUse": "20",
                "sequence": "5250",
                "notes": [
                    "Required prior to the mandated HIPAA National Provider Identifier (NPI) implementation date when an identification number other than the NPI is necessary for the receiver to identify the provider.\nOR\nRequired on or after the mandated NPI Implementation Date when NM109 in this loop is not used and an identification number other than the NPI is necessary for the receiver to identify the provider.\nIf not required by this implementation guide, do not send.",
                    "When it is necessary to report one or more non-destination payer Secondary Identifiers, the composite data element in REF04 is used to identify the payer who assigned this identifier."
                ]
            },
            {
                "kind": "loop",
                "loopId": "2420E",
                "level": null,
                "requirement": "O",
                "repeat": "1",
                "sequence": "5000"
            },
            {
                "kind": "segment",
                "segmentId": "NM1",
                "name": "Ordering Provider Name",
                "purpose": "To supply the full name of an individual or organizational entity",
                "requirement": "M",
                "maxUse": "1",
                "sequence": "5000",
                "notes": [
                    "Required when the service or supply was ordered by a provider who is different than the rendering provider for this service line.\nIf not required by this implementation guide, do not send."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "N3",
                "name": "Ordering Provider Address",
                "purpose": "To specify the location of the named party",
                "requirement": "O",
                "maxUse": "1",
                "sequence": "5140",
                "notes": [
                    "Required when a Durable Medical Equipment Regional Carrier Certificate of Medical Necessity (DMERC CMN) or DMERC Information Form (DIF), or Oxygen Therapy Certification is included on this service line. If not required by this implementation guide, do not send."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "N4",
                "name": "Ordering Provider City, State, ZIP Code",
                "purpose": "To specify the geographic place of the named party",
                "requirement": "O",
                "maxUse": "1",
                "sequence": "5200",
                "notes": [
                    "Required when a Durable Medical Equipment Regional Carrier Certificate of Medical Necessity (DMERC CMN) or DMERC Information Form (DIF), or Oxygen Therapy Certification is included on this service line. If not required by this implementation guide, do not send."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "REF",
                "name": "Ordering Provider Secondary Identification",
                "purpose": "To specify identifying information",
                "requirement": "O",
                "maxUse": "20",
                "sequence": "5250",
                "notes": [
                    "Required prior to the mandated HIPAA National Provider Identifier (NPI) implementation date when an identification number other than the NPI is necessary for the receiver to identify the provider.\nOR\nRequired on or after the mandated NPI Implementation Date when NM109 in this loop is not used and an identification number other than the NPI is necessary for the receiver to identify the provider.\nIf not required by this implementation guide, do not send.",
                    "When it is necessary to report one or more non-destination payer Secondary Identifiers, the composite data element in REF04 is used to identify the payer who assigned this identifier."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "PER",
                "name": "Ordering Provider Contact Information",
                "purpose": "To identify a person or office to whom administrative communications should be directed",
                "requirement": "O",
                "maxUse": "1",
                "sequence": "5300",
                "notes": [
                    "Required when a Durable Medical Equipment Regional Carrier Certificate of Medical Necessity (DMERC CMN) or DMERC Information Form (DIF), or Oxygen Therapy Certification is included on this service line. If not required by this implementation guide, do not send.",
                    "When the communication number represents a telephone number in the United States and other countries using the North American Dialing Plan (for voice, data, fax, etc.), the communication number must always include the area code and phone number using the format AAABBBCCCC where AAA is the area code, BBB is the telephone number prefix, and CCCC is the telephone number. Therefore, the following telephone number (555) 555-1234 would be represented as 5555551234. Do not submit long distance access numbers, such as \"1\", in the telephone number. Telephone extensions, when applicable, must be submitted in the next element immediately following the telephone number. When submitting telephone extensions, only submit the numeric extension. Do not include data that indicates an extension, such as \"ext\" or \"x-\"."
                ]
            },
            {
                "kind": "loop",
                "loopId": "2420F",
                "level": null,
                "requirement": "O",
                "repeat": "2",
                "sequence": "5000"
            },
            {
                "kind": "segment",
                "segmentId": "NM1",
                "name": "Referring Provider Name",
                "purpose": "To supply the full name of an individual or organizational entity",
                "requirement": "M",
                "maxUse": "1",
                "sequence": "5000",
                "notes": [
                    "When reporting the provider who ordered services such as diagnostic and lab, use Loop ID-2310A at the claim level. For ordered services such as Durable Medical Equipment, use Loop ID-2420E at the line level.",
                    "When there is only one referral on the claim, use code \"DN - Referring Provider\". When more than one referral exists and there is a requirement to report the additional referral, use code DN in the first iteration of this loop to indicate the referral received by the rendering provider on this claim. Use code \"P3 - Primary Care Provider\" in the second iteration of the loop to indicate the initial referral from the primary care provider or whatever provider wrote the initial referral for this patient's episode of care being billed/reported in this transaction.",
                    "Required when this service line involves a referral and the referring provider differs from that reported at the claim level (loop 2310A). If not required by this implementation guide, may be provided at the sender's discretion, but cannot be required by the receiver."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "REF",
                "name": "Referring Provider Secondary Identification",
                "purpose": "To specify identifying information",
                "requirement": "O",
                "maxUse": "20",
                "sequence": "5250",
                "notes": [
                    "Required prior to the mandated HIPAA National Provider Identifier (NPI) implementation date when an identification number other than the NPI is necessary for the receiver to identify the provider.\nOR\nRequired on or after the mandated NPI Implementation Date when NM109 in this loop is not used and an identification number other than the NPI is necessary for the receiver to identify the provider.\nIf not required by this implementation guide, do not send.",
                    "When it is necessary to report one or more non-destination payer Secondary Identifiers, the composite data element in REF04 is used to identify the payer who assigned this identifier."
                ]
            },
            {
                "kind": "loop",
                "loopId": "2420G",
                "level": null,
                "requirement": "O",
                "repeat": "1",
                "sequence": "5000"
            },
            {
                "kind": "segment",
                "segmentId": "NM1",
                "name": "Ambulance Pick-up Location",
                "purpose": "To supply the full name of an individual or organizational entity",
                "requirement": "M",
                "maxUse": "1",
                "sequence": "5000",
                "notes": [
                    "Required when the ambulance pick-up location for this service line is different than the ambulance pick-up location provided in Loop ID-2310E. If not required by this implementation guide, do not send.;"
                ]
            },
            {
                "kind": "segment",
                "segmentId": "N3",
                "name": "Ambulance Pick-up Location Address",
                "purpose": "To specify the location of the named party",
                "requirement": "M",
                "maxUse": "1",
                "sequence": "5140",
                "notes": [
                    "If the ambulance pickup location is in an area where there are no street addresses, enter a description of where the service was rendered (for example, \"crossroad of State Road 34 and 45\" or \"Exit near Mile marker 265 on Interstate 80\".)"
                ]
            },
            {
                "kind": "segment",
                "segmentId": "N4",
                "name": "Ambulance Pick-up Location City, State, ZIP Code",
                "purpose": "To specify the geographic place of the named party",
                "requirement": "M",
                "maxUse": "1",
                "sequence": "5200"
            },
            {
                "kind": "loop",
                "loopId": "2420H",
                "level": null,
                "requirement": "O",
                "repeat": "1",
                "sequence": "5000"
            },
            {
                "kind": "segment",
                "segmentId": "NM1",
                "name": "Ambulance Drop-off Location",
                "purpose": "To supply the full name of an individual or organizational entity",
                "requirement": "M",
                "maxUse": "1",
                "sequence": "5000",
                "notes": [
                    "Required when the ambulance drop-off location for this service line is different than the ambulance drop-off location provided in Loop ID-2310F. If not required by this implementation guide, do not send."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "N3",
                "name": "Ambulance Drop-off Location Address",
                "purpose": "To specify the location of the named party",
                "requirement": "M",
                "maxUse": "1",
                "sequence": "5140",
                "notes": [
                    "If the ambulance drop-off location is in an area where there are no street addresses, enter a description of where the service was rendered (for example, \"crossroad of State Road 34 and 45\" or \"Exit near Mile marker 265 on Interstate 80\".)"
                ]
            },
            {
                "kind": "segment",
                "segmentId": "N4",
                "name": "Ambulance Drop-off Location City, State, ZIP Code",
                "purpose": "To specify the geographic place of the named party",
                "requirement": "M",
                "maxUse": "1",
                "sequence": "5200"
            },
            {
                "kind": "loop",
                "loopId": "2430",
                "level": null,
                "requirement": "O",
                "repeat": "15",
                "sequence": "5400"
            },
            {
                "kind": "segment",
                "segmentId": "SVD",
                "name": "Line Adjudication Information",
                "purpose": "To convey service line adjudication information for coordination of benefits between the initial payers of a health care claim and all subsequent payers",
                "requirement": "M",
                "maxUse": "1",
                "sequence": "5400",
                "notes": [
                    "Required when the claim has been previously adjudicated by payer identified in Loop ID-2330B and this service line has payments and/or adjustments applied to it. If not required by this implementation guide, do not send.",
                    "To show unbundled lines: If, in the original claim, line 3 is unbundled into (for example) 2 additional lines, then the SVD for line 3 is used 3 times: once for the original adjustment to line 3 and then two more  times for the additional unbundled lines."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "CAS",
                "name": "Line Adjustment",
                "purpose": "To supply adjustment reason codes and amounts as needed for an entire claim or for a particular service within the claim being paid",
                "requirement": "O",
                "maxUse": "5",
                "sequence": "5450",
                "notes": [
                    "Required when the payer identified in Loop 2330B made line level adjustments which caused the amount paid to differ from the amount originally charged. If not required by this implementation guide, do not send.",
                    "A single CAS segment contains six repetitions of the \"adjustment trio\" composed of adjustment reason code, adjustment amount, and adjustment quantity. These six adjustment trios are used to report up to six adjustments related to a particular Claim Adjustment Group Code (CAS01). The first non-zero adjustment is reported in the first adjustment trio (CAS02-CAS04). If there is a second non-zero adjustment, it is reported in the second adjustment trio (CAS05-CAS07), and so on through the sixth adjustment trio (CAS17-CAS19)."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "DTP",
                "name": "Line Check or Remittance Date",
                "purpose": "To specify any or all of a date, a time, or a time period",
                "requirement": "M",
                "maxUse": "1",
                "sequence": "5500"
            },
            {
                "kind": "segment",
                "segmentId": "AMT",
                "name": "Remaining Patient Liability",
                "purpose": "To indicate the total monetary amount",
                "requirement": "O",
                "maxUse": "1",
                "sequence": "5505",
                "notes": [
                    "In the judgment of the provider, this is the remaining amount to be paid after adjudication by the Other Payer referenced in SVD01 of this iteration of Loop ID-2430.",
                    "This segment is only used in provider submitted claims. It is not used in Payer-to-Payer Coordination of Benefits (COB).",
                    "Required when the Other Payer referenced in SVD01 of this iteration of Loop ID-2430 has adjudicated this claim, provided line level information, and the provider has the ability to report line item information. If not required by this implementation guide, do not send.",
                    "This segment is not used if the claim level (Loop ID-2320) Remaining Patient Liability AMT segment is used for this Other Payer."
                ]
            },
            {
                "kind": "loop",
                "loopId": "2440",
                "level": null,
                "requirement": "O",
                "repeat": ">1",
                "sequence": "5510"
            },
            {
                "kind": "segment",
                "segmentId": "LQ",
                "name": "Form Identification Code",
                "purpose": "To identify standard industry codes",
                "requirement": "M",
                "maxUse": "1",
                "sequence": "5510",
                "notes": [
                    "Required when adjudication is known to be impacted by one of the types of supporting documentation (standardized paper forms) listed in LQ01. If not required by this implementation guide, do not send.",
                    "Loop ID-2440 is designed to allow providers to attach standardized supplemental information to the claim when required to do so by the payer. The LQ segment contains information to identify the form (LQ01) and the specific form number (LQ02). In the example given below, LQ01=UT which identifies the form as a Medicare DMERC CMN form. LQ02=01.02 identifies which DMERC CMN form is being used.",
                    "An example application of this Form Identification Code Loop is for Medicare DMERC claims for which the DME provider is required to obtain a Certificate of Medical Necessity (DMERC CMN) or DMERC Information Form (DIF), or Oxygen Therapy Certification from the referring physician. Another example is payer documentation requirements for Home Health services."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "FRM",
                "name": "Supporting Documentation",
                "purpose": "To specify information in response to a codified questionnaire document",
                "requirement": "M",
                "maxUse": "99",
                "sequence": "5520",
                "notes": [
                    "The LQ segment is used to identify the general (LQ01) and specific type (LQ02) for the form being reported in Loop ID-2440. The FRM segment is used to answer specific questions on the form identified in the LQ segment. FRM01 is used to indicate the question being answered. Answers can take one of 4 forms: FRM02 for Yes/No questions, FRM03 for text/uncodified answers, FRM04 for answers which use dates, and FRM05 for answers which are percents. For each FRM01 (question) use a remaining FRM element, choosing the element which has the most appropriate format. One FRM segment is used for each question/answer pair.\n\nThe example below shows how the FRM can be used to answer all the pertinent questions on DMERC form 0802 (LQ*UT*08.02~)."
                ]
            },
            {
                "kind": "loop",
                "loopId": "2000C",
                "level": 8,
                "requirement": "O",
                "repeat": ">1",
                "sequence": "0010"
            },
            {
                "kind": "segment",
                "segmentId": "HL",
                "name": "Patient Hierarchical Level",
                "purpose": "To identify dependencies among and the content of hierarchically related groups of data segments",
                "requirement": "M",
                "maxUse": "1",
                "sequence": "0010",
                "notes": [
                    "Required when the patient is a dependent of the subscriber identified in Loop ID-2000B and cannot be uniquely identified to the payer using the subscriber's identifier in the Subscriber Level. If not required by this implementation guide, do not send.",
                    "There are no HLs subordinate to the Patient HL.",
                    "If a patient is a dependent of a subscriber and can be uniquely identified to the payer by a unique Identification Number, then the patient is considered the subscriber and is to be identified in the Subscriber Level."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "PAT",
                "name": "Patient Information",
                "purpose": "To supply patient information",
                "requirement": "M",
                "maxUse": "1",
                "sequence": "0070"
            },
            {
                "kind": "loop",
                "loopId": "2010CA",
                "level": 8,
                "requirement": "M",
                "repeat": "1",
                "sequence": "0150"
            },
            {
                "kind": "segment",
                "segmentId": "NM1",
                "name": "Patient Name",
                "purpose": "To supply the full name of an individual or organizational entity",
                "requirement": "M",
                "maxUse": "1",
                "sequence": "0150"
            },
            {
                "kind": "segment",
                "segmentId": "N3",
                "name": "Patient Address",
                "purpose": "To specify the location of the named party",
                "requirement": "M",
                "maxUse": "1",
                "sequence": "0250"
            },
            {
                "kind": "segment",
                "segmentId": "N4",
                "name": "Patient City, State, ZIP Code",
                "purpose": "To specify the geographic place of the named party",
                "requirement": "M",
                "maxUse": "1",
                "sequence": "0300"
            },
            {
                "kind": "segment",
                "segmentId": "DMG",
                "name": "Patient Demographic Information",
                "purpose": "To supply demographic information",
                "requirement": "M",
                "maxUse": "1",
                "sequence": "0320"
            },
            {
                "kind": "segment",
                "segmentId": "REF",
                "name": "Property and Casualty Claim Number",
                "purpose": "To specify identifying information",
                "requirement": "O",
                "maxUse": "1",
                "sequence": "0350",
                "notes": [
                    "Required when the services included in this claim are to be considered as part of a property and casualty claim. If not required by this implementation guide, do not send.",
                    "This is a property and casualty payer-assigned claim number. Providers receive this number from the property and casualty payer during eligibility determinations or some other communication with that payer. See Section 1.4.2, Property and Casualty, for additional information about property and casualty claims.;",
                    "This segment is not a HIPAA requirement as of this writing."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "REF",
                "name": "Property and Casualty Patient Identifier",
                "purpose": "To specify identifying information",
                "requirement": "O",
                "maxUse": "1",
                "sequence": "0350",
                "notes": [
                    "Required when an identification number is needed by the receiver to identify the patient for Property and Casualty claims. If not required by this implementation guide, do not send."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "PER",
                "name": "Property and Casualty Patient Contact Information",
                "purpose": "To identify a person or office to whom administrative communications should be directed",
                "requirement": "O",
                "maxUse": "1",
                "sequence": "0400",
                "notes": [
                    "Required for Property and Casualty claims when this information is different than the information provided in the Subscriber Contact Information PER segment in Loop ID-2010BA and this information is deemed necessary by the submitter. If not required by this implementation guide, do not send.",
                    "When the communication number represents a telephone number in the United States and other countries using the North American Dialing Plan (for voice, data, fax, etc.), the communication number must always include the area code and phone number using the format AAABBBCCCC where AAA is the area code, BBB is the telephone number prefix, and CCCC is the telephone number. Therefore, the following telephone number (555) 555-1234 would be represented as 5555551234. Do not submit long distance access numbers, such as \"1\", in the telephone number. Telephone extensions, when applicable, must be submitted in the next element immediately following the telephone number. When submitting telephone extensions, only submit the numeric extension. Do not include data that indicates an extension, such as \"ext\" or \"x-\"."
                ]
            },
            {
                "kind": "loop",
                "loopId": "2300",
                "level": null,
                "requirement": "M",
                "repeat": "100",
                "sequence": "1300"
            },
            {
                "kind": "segment",
                "segmentId": "CLM",
                "name": "Claim Information",
                "purpose": "To specify basic data about the claim",
                "requirement": "M",
                "maxUse": "1",
                "sequence": "1300",
                "notes": [
                    "The developers of this implementation guide recommend that trading partners limit the size of the transaction (ST-SE envelope) to a maximum of 5000 CLM segments. There is no recommended limit to the number of ST-SE transactions within a GS-GE or ISA-IEA. Willing trading partners can agree to set limits higher.",
                    "For purposes of this documentation, the claim detail information is presented only in the dependent level. Specific claim detail information can be given in either the subscriber or the dependent hierarchical level. Because of this, the claim information is said to \"float.\" Claim information is positioned in the same hierarchical level that describes its owner-participant, either the subscriber or the dependent. In other words, the claim information, Loop ID-2300, is placed following Loop ID-2010BB in the Subscriber Hierarchical Level (HL) when patient information is sent in Loop ID-2010BA of the Subscriber HL. Claim information is placed in the Patient HL when the patient information is sent in Loop ID-2010CA of the Patient HL. When the patient is the subscriber or is considered to be the subscriber, Loop ID-2000C and Loop ID-2010CA are not sent. See Subscriber/Patient HL Segment explanation in section 1.4.3.2.2.1 for details."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "DTP",
                "name": "Date - Onset of Current Illness or Symptom",
                "purpose": "To specify any or all of a date, a time, or a time period",
                "requirement": "O",
                "maxUse": "1",
                "sequence": "1350",
                "notes": [
                    "Required for the initial medical service or visit performed in response to a medical emergency when the date is available and is different than the date of service. If not required by this implementation guide, do not send.",
                    "This date is the onset of acute symptoms for the current illness or condition."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "DTP",
                "name": "Date - Initial Treatment Date",
                "purpose": "To specify any or all of a date, a time, or a time period",
                "requirement": "O",
                "maxUse": "1",
                "sequence": "1350",
                "notes": [
                    "Required when the Initial Treatment Date is known to impact adjudication for claims involving spinal manipulation, physical therapy, occupational therapy, speech language pathology, dialysis, optical refractions, or pregnancy. If not required by this implementation guide, do not send.",
                    "Dates in Loop ID-2300 apply to all service lines within Loop ID-2400 unless a DTP segment occurs in Loop ID-2400 with the same value in DTP01. In that case, the DTP in Loop ID-2400 overrides the DTP in Loop ID-2300 for that service line only."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "DTP",
                "name": "Date - Last Seen Date",
                "purpose": "To specify any or all of a date, a time, or a time period",
                "requirement": "O",
                "maxUse": "1",
                "sequence": "1350",
                "notes": [
                    "Required when claims involve services for routine foot care and it is known to impact the payer's adjudication process. If not required by this implementation guide, do not send.",
                    "This is the date that the patient was seen by the attending or supervising physician for the qualifying medical condition related to the services performed.",
                    "Dates in Loop ID-2300 apply to all service lines within Loop ID-2400 unless a DTP segment occurs in Loop ID-2400 with the same value in DTP01. In that case, the DTP in Loop ID-2400 overrides the DTP in Loop ID-2300 for that service line only."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "DTP",
                "name": "Date - Acute Manifestation",
                "purpose": "To specify any or all of a date, a time, or a time period",
                "requirement": "O",
                "maxUse": "1",
                "sequence": "1350",
                "notes": [
                    "Required when Loop ID-2300 CR208 = \"A\" or \"M\", the claim involves spinal manipulation, and the payer is Medicare. If not required by this implementation guide, do not send."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "DTP",
                "name": "Date - Accident",
                "purpose": "To specify any or all of a date, a time, or a time period",
                "requirement": "O",
                "maxUse": "1",
                "sequence": "1350",
                "notes": [
                    "Required when CLM11-1 or CLM11-2 has a value of `AA' or `OA'.\nOR\nRequired when CLM11-1 or CLM11-2 has a value of `EM' and this claim is the result of an accident.\nIf not required by this implementation guide, do not send."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "DTP",
                "name": "Date - Last Menstrual Period",
                "purpose": "To specify any or all of a date, a time, or a time period",
                "requirement": "O",
                "maxUse": "1",
                "sequence": "1350",
                "notes": [
                    "Required when, in the judgment of the provider, the services on this claim are related to the patient's pregnancy. If not required by this implementation guide, do not send."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "DTP",
                "name": "Date - Last X-ray Date",
                "purpose": "To specify any or all of a date, a time, or a time period",
                "requirement": "O",
                "maxUse": "1",
                "sequence": "1350",
                "notes": [
                    "Required when claim involves spinal manipulation and an x-ray was taken. If not required by this implementation guide, do not send.",
                    "Dates in Loop ID-2300 apply to all service lines within Loop ID-2400 unless a DTP segment occurs in Loop ID-2400 with the same value in DTP01. In that case, the DTP in Loop ID-2400 overrides the DTP in Loop ID-2300 for that service line only."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "DTP",
                "name": "Date - Hearing and Vision Prescription Date",
                "purpose": "To specify any or all of a date, a time, or a time period",
                "requirement": "O",
                "maxUse": "1",
                "sequence": "1350",
                "notes": [
                    "Required on claims where a prescription has been written for hearing devices or vision frames and lenses and it is being billed on this claim. If not required by this implementation guide, do not send."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "DTP",
                "name": "Date - Disability Dates",
                "purpose": "To specify any or all of a date, a time, or a time period",
                "requirement": "O",
                "maxUse": "1",
                "sequence": "1350",
                "notes": [
                    "Required on claims involving disability where, in the judgment of the provider, the patient was or will be unable to perform the duties normally associated with his/her work.\nOR\nRequired on non-HIPAA claims (for example workers compensation or property and casualty) when required by the claims processor.\nIf not required by this implementation guide, do not send."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "DTP",
                "name": "Date - Last Worked",
                "purpose": "To specify any or all of a date, a time, or a time period",
                "requirement": "O",
                "maxUse": "1",
                "sequence": "1350",
                "notes": [
                    "Required on claims where this information is necessary for adjudication of the claim (for example, workers compensation claims involving absence from work). If not required by this implementation guide, do not send."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "DTP",
                "name": "Date - Authorized Return to Work",
                "purpose": "To specify any or all of a date, a time, or a time period",
                "requirement": "O",
                "maxUse": "1",
                "sequence": "1350",
                "notes": [
                    "Required on claims where this information is necessary for adjudication of the claim (for example, workers compensation claims involving absence from work). If not required by this implementation guide, do not send."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "DTP",
                "name": "Date - Admission",
                "purpose": "To specify any or all of a date, a time, or a time period",
                "requirement": "O",
                "maxUse": "1",
                "sequence": "1350",
                "notes": [
                    "Required on all ambulance claims when the patient was known to be admitted to the hospital.\nOR\nRequired on all claims involving inpatient medical visits.\nIf not required by this implementation guide, do not send."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "DTP",
                "name": "Date - Discharge",
                "purpose": "To specify any or all of a date, a time, or a time period",
                "requirement": "O",
                "maxUse": "1",
                "sequence": "1350",
                "notes": [
                    "Required for inpatient claims when the patient was discharged from the facility and the discharge date is known. If not required by this implementation guide, do not send."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "DTP",
                "name": "Date - Assumed and Relinquished Care Dates",
                "purpose": "To specify any or all of a date, a time, or a time period",
                "requirement": "O",
                "maxUse": "2",
                "sequence": "1350",
                "notes": [
                    "Required to indicate \"assumed care date\" or \"relinquished care date\" when providers share post-operative care (global surgery claims). If not required by this implementation guide, do not send.",
                    "Assumed Care Date is the date care was assumed by another provider during post-operative care. Relinquished Care Date is the date the provider filing this claim ceased post-operative care. See Medicare guidelines for further explanation of these dates.\n\nExample: Surgeon \"A\" relinquished post-operative care to Physician \"B\" five days after surgery. When Surgeon \"A\" submits a claim, \"A\" will use code \"091 - Report End\" to indicate the day the surgeon relinquished care of this patient to Physician \"B\". When Physician \"B\" submits a claim, \"B\" will use code \"090 - Report Start\" to indicate the date they assumed care of this patient from Surgeon \"A\"."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "DTP",
                "name": "Date - Property and Casualty Date of First Contact",
                "purpose": "To specify any or all of a date, a time, or a time period",
                "requirement": "O",
                "maxUse": "1",
                "sequence": "1350",
                "notes": [
                    "Required for Property and Casualty claims when state mandated. If not required by this implementation guide, do not send.",
                    "This is the date the patient first consulted the service provider for this condition. The date of first contact is the date the patient first consulted the provider by any means. It is not necessarily the Initial Treatment Date."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "DTP",
                "name": "Date - Repricer Received Date",
                "purpose": "To specify any or all of a date, a time, or a time period",
                "requirement": "O",
                "maxUse": "1",
                "sequence": "1350",
                "notes": [
                    "Required when a repricer is passing the claim onto the payer. If not required by this implementation guide, do not send."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "PWK",
                "name": "Claim Supplemental Information",
                "purpose": "To identify the type or transmission or both of paperwork or supporting information",
                "requirement": "O",
                "maxUse": "10",
                "sequence": "1550",
                "notes": [
                    "Required when there is a paper attachment following this claim.\nOR\nRequired when attachments are sent electronically (PWK02 = EL) but are transmitted in another functional group (for example, 275) rather than by paper. PWK06 is then used to identify the attached electronic documentation. The number in PWK06 is carried in the TRN of the electronic attachment.\nOR\nRequired when the provider deems it necessary to identify additional information that is being held at the provider's office and is available upon request by the payer (or appropriate entity), but the information is not being submitted with the claim. Use the value of \"AA\" in PWK02 to convey this specific use of the PWK segment.\nIf not required by this implementation guide, do not send."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "CN1",
                "name": "Contract Information",
                "purpose": "To specify basic data about the contract or contract line item",
                "requirement": "O",
                "maxUse": "1",
                "sequence": "1600",
                "notes": [
                    "The developers of this implementation guide note that the CN1 segment is for use only for post-adjudicated claims, which do not meet the definition of a health care claim under HIPAA. Consequently, at the time of this writing, the CN1 segment is for non-HIPAA use only.",
                    "Required when the submitter is contractually obligated to supply this information on post-adjudicated claims. If not required by this implementation guide, do not send."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "AMT",
                "name": "Patient Amount Paid",
                "purpose": "To indicate the total monetary amount",
                "requirement": "O",
                "maxUse": "1",
                "sequence": "1750",
                "notes": [
                    "Required when patient has made payment specifically toward this claim. If not required by this implementation guide, do not send.",
                    "Patient Amount Paid refers to the sum of all amounts paid on the claim by the patient or his or her representative(s)."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "REF",
                "name": "Service Authorization Exception Code",
                "purpose": "To specify identifying information",
                "requirement": "O",
                "maxUse": "1",
                "sequence": "1800",
                "notes": [
                    "Required when mandated by government law or regulation to obtain authorization for specific service(s) but, for the reasons listed in REF02, the service was performed without obtaining the authorization. If not required by this implementation guide, do not send."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "REF",
                "name": "Mandatory Medicare (Section 4081) Crossover Indicator",
                "purpose": "To specify identifying information",
                "requirement": "O",
                "maxUse": "1",
                "sequence": "1800",
                "notes": [
                    "Required when the submitter is Medicare and the claim is a Medigap or COB crossover claim. If not required by this implementation guide, do not send."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "REF",
                "name": "Mammography Certification Number",
                "purpose": "To specify identifying information",
                "requirement": "O",
                "maxUse": "1",
                "sequence": "1800",
                "notes": [
                    "Required when mammography services are rendered by a certified mammography provider. If not required by this implementation guide, do not send."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "REF",
                "name": "Referral Number",
                "purpose": "To specify identifying information",
                "requirement": "O",
                "maxUse": "1",
                "sequence": "1800",
                "notes": [
                    "Required when a referral number is assigned by the payer or Utilization Management Organization (UMO)\nAND\na referral is involved.\nIf not required by this implementation guide, do not send.",
                    "Numbers at this position apply to the entire claim unless they are overridden in the REF segment in Loop ID-2400. A reference identification is considered to be overridden if the value in REF01 is the same in both the Loop ID-2300 REF segment and the Loop ID-2400 REF segment. In that case, the Loop ID-2400 REF applies only to that specific line."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "REF",
                "name": "Prior Authorization",
                "purpose": "To specify identifying information",
                "requirement": "O",
                "maxUse": "1",
                "sequence": "1800",
                "notes": [
                    "Generally, preauthorization numbers are assigned by the payer or UMO to authorize a service prior to its being performed. The UMO (Utilization Management Organization) is generally the entity empowered to make a decision regarding the outcome of a health services review or the owner of information. The prior authorization number carried in this REF is specific to the destination payer reported in the Loop ID-2010BB. If other payers have similar numbers for this claim, report that information in the Loop ID-2330 loop REF which holds that payer's information.",
                    "Numbers at this position apply to the entire claim unless they are overridden in the REF segment in Loop ID-2400. A reference identification is considered to be overridden if the value in REF01 is the same in both the Loop ID-2300 REF segment and the Loop ID-2400 REF segment. In that case, the Loop ID-2400 REF applies only to that specific line.",
                    "Required when an authorization number is assigned by the payer or UMO\nAND\nthe services on this claim were preauthorized.\nIf not required by this implementation guide, do not send."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "REF",
                "name": "Payer Claim Control Number",
                "purpose": "To specify identifying information",
                "requirement": "O",
                "maxUse": "1",
                "sequence": "1800",
                "notes": [
                    "Required when CLM05-3 (Claim Frequency Code) indicates this claim is a replacement or void to a previously adjudicated claim. If not required by this implementation guide, do not send.",
                    "This information is specific to the destination payer reported in Loop ID-2010BB."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "REF",
                "name": "Clinical Laboratory Improvement Amendment (CLIA) Number",
                "purpose": "To specify identifying information",
                "requirement": "O",
                "maxUse": "1",
                "sequence": "1800",
                "notes": [
                    "Required for all CLIA certified facilities performing CLIA covered laboratory services. If not required by this implementation guide, do not send.",
                    "If a CLIA number is indicated at the line level (Loop ID-2400) in addition to the claim level (Loop ID-2300), that would indicate an exception to the CLIA number at the claim level for that individual line.",
                    "In cases where this claim contains both in-house and outsourced  laboratory services, the CLIA Number for laboratory services performed by the Billing or Rendering Provider is reported in this loop. The CLIA number for laboratory services which were outsourced is reported in Loop ID-2400."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "REF",
                "name": "Repriced Claim Number",
                "purpose": "To specify identifying information",
                "requirement": "O",
                "maxUse": "1",
                "sequence": "1800",
                "notes": [
                    "Required when this information is deemed necessary by the repricer. The segment is not completed by providers. The information is completed by repricers only. If not required by this implementation guide, do not send.",
                    "This information is specific to the destination payer reported in Loop ID-2010BB."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "REF",
                "name": "Adjusted Repriced Claim Number",
                "purpose": "To specify identifying information",
                "requirement": "O",
                "maxUse": "1",
                "sequence": "1800",
                "notes": [
                    "Required when this information is deemed necessary by the repricer. The segment is not completed by providers. The information is completed by repricers only. If not required by this implementation guide, do not send.",
                    "This information is specific to the destination payer reported in Loop ID-2010BB."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "REF",
                "name": "Investigational Device Exemption Number",
                "purpose": "To specify identifying information",
                "requirement": "O",
                "maxUse": "1",
                "sequence": "1800",
                "notes": [
                    "Required when claim involves a Food and Drug Administration (FDA) assigned investigational device exemption (IDE) number. When more than one IDE applies, they must be split into separate claims. If not required by this implementation guide, do not send."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "REF",
                "name": "Claim Identifier For Transmission Intermediaries",
                "purpose": "To specify identifying information",
                "requirement": "O",
                "maxUse": "1",
                "sequence": "1800",
                "notes": [
                    "Required when this information is deemed necessary by transmission intermediaries (Automated Clearinghouses, and others) who need to attach their own unique claim number. If not required by this implementation guide, do not send.",
                    "Although this REF is supplied for transmission intermediaries to attach their own unique claim number to a claim, 837-recipients are not required under HIPAA to return this number in any HIPAA transaction. Trading partners may voluntarily agree to this interaction if they wish."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "REF",
                "name": "Medical Record Number",
                "purpose": "To specify identifying information",
                "requirement": "O",
                "maxUse": "1",
                "sequence": "1800",
                "notes": [
                    "Required when the provider needs to identify for future inquiries, the  actual medical record of the patient identified in either Loop ID-2010BA or Loop ID-2010CA for this episode of care. If not required by this implementation guide, do not send."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "REF",
                "name": "Demonstration Project Identifier",
                "purpose": "To specify identifying information",
                "requirement": "O",
                "maxUse": "1",
                "sequence": "1800",
                "notes": [
                    "Required when it is necessary to identify claims which are atypical in ways such as content, purpose, and/or payment, as could be the case for a demonstration or other special project, or a clinical trial. If not required by this implementation guide, do not send."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "REF",
                "name": "Care Plan Oversight",
                "purpose": "To specify identifying information",
                "requirement": "O",
                "maxUse": "1",
                "sequence": "1800",
                "notes": [
                    "Required when the physician is billing Medicare for Care Plan Oversight (CPO). If not required by this implementation guide, do not send.",
                    "This is the number of the home health agency or hospice providing Medicare covered services to the patient for the period during which CPO services were furnished.\n Prior to the mandated HIPAA National Provider Identifier (NPI) implementation date this number is the Medicare Number.\nOn or after the mandated HIPAA National Provider Identifier (NPI) implementation date this is the NPI."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "K3",
                "name": "File Information",
                "purpose": "To transmit a fixed-format record or matrix contents",
                "requirement": "O",
                "maxUse": "10",
                "sequence": "1850",
                "notes": [
                    "Required when ALL of the following conditions are met:\n-  A regulatory agency concludes it must use the K3 to meet an emergency\n legislative requirement;\n-  The administering regulatory agency or other state organization has\n completed each one of the following steps:\n  contacted the X12N workgroup, \n  requested a review of the K3 data requirement to ensure there is not\n   an existing method within the implementation guide to meet this\n   requirement\n-  X12N determines that there is no method to meet the requirement.\nIf not required by this implementation guide, do not send.",
                    "At the time of publication of this implementation, K3 segments have no specific use. The K3 segment is expected to be used only when necessary to meet the unexpected data requirement of a legislative authority. Before this segment can be used : \n- The X12N Health Care Claim workgroup must conclude there is no other available option in the implementation guide to meet the emergency legislative requirement.\n- The requestor must submit a proposal for approval accompanied by the relevant business documentation to the X12N Health Care Claim workgroup chairs and receive approval for the request.\nUpon review of the request, X12N will issue an approval or denial decision to the requesting entity. Approved usage(s) of the K3 segment will be reviewed by the X12N Health Care Claim workgroup to develop a permanent change to include the business case in future transaction implementations.",
                    "Only when all of the requirements above have been met, may the regulatory agency require the temporary use of the K3 segment.",
                    "X12N will submit the necessary data maintenance and refer the request to the appropriate data content committee(s)."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "NTE",
                "name": "Claim Note",
                "purpose": "To transmit information in a free-form format, if necessary, for comment or special instruction",
                "requirement": "O",
                "maxUse": "1",
                "sequence": "1900",
                "notes": [
                    "Required when in the judgment of the provider, the information is needed to substantiate the medical treatment and is not supported elsewhere within the claim data set.\nIf not required by this implementation guide, do not send.",
                    "Information in the NTE segment in Loop ID-2300 applies to the entire claim unless overridden by information in the NTE segment in Loop ID-2400. Information is considered to be overridden when the value in NTE01 in Loop ID-2400 is the same as the value in NTE01 in Loop ID-2300.",
                    "The developers of this implementation guide discourage using narrative information within the 837. Trading partners who use narrative information with claims are strongly encouraged to codify that information within the X12 environment.;"
                ]
            },
            {
                "kind": "segment",
                "segmentId": "CR1",
                "name": "Ambulance Transport Information",
                "purpose": "To supply information related to the ambulance service rendered to a patient",
                "requirement": "O",
                "maxUse": "1",
                "sequence": "1950",
                "notes": [
                    "Required on all claims involving ambulance transport services. If not required by this implementation guide, do not send.",
                    "The CR1 segment in Loop ID-2300 applies to the entire claim unless overridden by a CR1 segment at the service line level in Loop ID-2400 with the same value in CR101."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "CR2",
                "name": "Spinal Manipulation Service Information",
                "purpose": "To supply information related to the chiropractic service rendered to a patient",
                "requirement": "O",
                "maxUse": "1",
                "sequence": "2000",
                "notes": [
                    "Required on chiropractic claims involving spinal manipulation when the information is known to impact the payer's adjudication process. If not required by this implementation guide, do not send."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "CRC",
                "name": "Ambulance Certification",
                "purpose": "To supply information on conditions",
                "requirement": "O",
                "maxUse": "3",
                "sequence": "2200",
                "notes": [
                    "Required when the claim involves ambulance transport services\nAND\nwhen reporting condition codes in any of CRC03 through CRC07. If not required by this implementation guide, do not send.",
                    "The CRC segment in Loop ID-2300 applies to the entire claim unless overridden by a CRC segment at the service line level in Loop ID-2400 with the same value in CRC01.",
                    "Repeat this segment only when it is necessary to report additional unique values to those reported in CRC03 thru CRC07."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "CRC",
                "name": "Patient Condition Information: Vision",
                "purpose": "To supply information on conditions",
                "requirement": "O",
                "maxUse": "3",
                "sequence": "2200",
                "notes": [
                    "Required on vision claims involving replacement lenses or frames when this information is known to impact reimbursement. If not required by this implementation guide, do not send."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "CRC",
                "name": "Homebound Indicator",
                "purpose": "To supply information on conditions",
                "requirement": "O",
                "maxUse": "1",
                "sequence": "2200",
                "notes": [
                    "Required for Medicare claims when an independent laboratory renders an EKG tracing or obtains a specimen from a homebound or institutionalized patient. If not required by this implementation guide, do not send."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "CRC",
                "name": "EPSDT Referral",
                "purpose": "To supply information on conditions",
                "requirement": "O",
                "maxUse": "1",
                "sequence": "2200",
                "notes": [
                    "Required on Early & Periodic Screening, Diagnosis, and Treatment (EPSDT) claims when the screening service is being billed in this claim. If not required by this implementation guide, do not send."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "HI",
                "name": "Health Care Diagnosis Code",
                "purpose": "To supply information related to the delivery of health care",
                "requirement": "M",
                "maxUse": "1",
                "sequence": "2310",
                "notes": [
                    "Do not transmit the decimal point for ICD codes. The decimal point is implied."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "HI",
                "name": "Anesthesia Related Procedure",
                "purpose": "To supply information related to the delivery of health care",
                "requirement": "O",
                "maxUse": "1",
                "sequence": "2310",
                "notes": [
                    "Required on claims where anesthesiology services are being billed or reported when the provider knows the surgical code and knows the adjudication of the claim will depend on provision of the surgical code. If not required by this implementation guide, do not send."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "HI",
                "name": "Condition Information",
                "purpose": "To supply information related to the delivery of health care",
                "requirement": "O",
                "maxUse": "2",
                "sequence": "2310",
                "notes": [
                    "Required when condition information applies to the claim.\nIf not required by this implementation guide, do not send."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "HCP",
                "name": "Claim Pricing/Repricing Information",
                "purpose": "To specify pricing or repricing information about a health care claim or line item",
                "requirement": "O",
                "maxUse": "1",
                "sequence": "2410",
                "notes": [
                    "Required when this information is deemed necessary by the repricer. The segment is not completed by providers. The information is completed by repricers only. If not required by this implementation guide, do not send.",
                    "This information is specific to the destination payer reported in Loop ID-2010BB.",
                    "For capitated encounters, pricing or repricing information usually is not applicable and is provided to qualify other information within the claim."
                ]
            },
            {
                "kind": "loop",
                "loopId": "2310A",
                "level": null,
                "requirement": "O",
                "repeat": "2",
                "sequence": "2500"
            },
            {
                "kind": "segment",
                "segmentId": "NM1",
                "name": "Referring Provider Name",
                "purpose": "To supply the full name of an individual or organizational entity",
                "requirement": "M",
                "maxUse": "1",
                "sequence": "2500",
                "notes": [
                    "Required when this claim involves a referral. If not required by this implementation guide, do not send.",
                    "When reporting the provider who ordered services such as diagnostic and lab, use Loop ID-2310A at the claim level. For ordered services such as Durable Medical Equipment, use Loop ID-2420E at the line level.",
                    "When there is only one referral on the claim, use code \"DN - Referring Provider\". When more than one referral exists and there is a requirement to report the additional referral, use code DN in the first iteration of this loop to indicate the referral received by the rendering provider on this claim. Use code \"P3 - Primary Care Provider\" in the second iteration of the loop to indicate the initial referral from the primary care provider or whatever provider wrote the initial referral for this patient's episode of care being billed/reported in this transaction.",
                    "Information in Loop ID-2310 applies to the entire claim unless overridden on a service line by the presence of Loop ID-2420 with the same value in NM101."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "REF",
                "name": "Referring Provider Secondary Identification",
                "purpose": "To specify identifying information",
                "requirement": "O",
                "maxUse": "3",
                "sequence": "2710",
                "notes": [
                    "The REF segment in Loop ID-2310 applies to the entire claim unless overridden on the service line level by the presence of a REF segment with the same value in REF01.",
                    "Required prior to the mandated HIPAA National Provider Identifier (NPI) implementation date when an identification number other than the NPI is necessary for the receiver to identify the provider.\nOR\nRequired on or after the mandated NPI Implementation Date when NM109 in this loop is not used and an identification number other than the NPI is necessary for the receiver to identify the provider.\nIf not required by this implementation guide, do not send."
                ]
            },
            {
                "kind": "loop",
                "loopId": "2310B",
                "level": null,
                "requirement": "O",
                "repeat": "1",
                "sequence": "2500"
            },
            {
                "kind": "segment",
                "segmentId": "NM1",
                "name": "Rendering Provider Name",
                "purpose": "To supply the full name of an individual or organizational entity",
                "requirement": "M",
                "maxUse": "1",
                "sequence": "2500",
                "notes": [
                    "Required when the Rendering Provider information is different than that carried in Loop ID-2010AA - Billing Provider.\nIf not required by this implementation guide, do not send.",
                    "Used for all types of rendering providers including laboratories. The Rendering Provider is the person or company (laboratory or other facility) who rendered the care. In the case where a substitute provider (locum tenens) was used, enter that provider's information here.",
                    "Information in Loop ID-2310 applies to the entire claim unless overridden on a service line by the presence of Loop ID-2420 with the same value in NM101."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "PRV",
                "name": "Rendering Provider Specialty Information",
                "purpose": "To specify the identifying characteristics of a provider",
                "requirement": "O",
                "maxUse": "1",
                "sequence": "2550",
                "notes": [
                    "Required when adjudication is known to be impacted by the provider taxonomy code. If not required by this implementation guide, do not send.",
                    "The PRV segment in Loop ID-2310 applies to the entire claim unless overridden on the service line level by the presence of a PRV segment with the same value in PRV01."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "REF",
                "name": "Rendering Provider Secondary Identification",
                "purpose": "To specify identifying information",
                "requirement": "O",
                "maxUse": "4",
                "sequence": "2710",
                "notes": [
                    "The REF segment in Loop ID-2310 applies to the entire claim unless overridden on the service line level by the presence of a REF segment with the same value in REF01.",
                    "Required prior to the mandated HIPAA National Provider Identifier (NPI) implementation date when an identification number other than the NPI is necessary for the receiver to identify the provider.\nOR\nRequired on or after the mandated NPI Implementation Date when NM109 in this loop is not used and an identification number other than the NPI is necessary for the receiver to identify the provider.\nIf not required by this implementation guide, do not send."
                ]
            },
            {
                "kind": "loop",
                "loopId": "2310C",
                "level": null,
                "requirement": "O",
                "repeat": "1",
                "sequence": "2500"
            },
            {
                "kind": "segment",
                "segmentId": "NM1",
                "name": "Service Facility Location Name",
                "purpose": "To supply the full name of an individual or organizational entity",
                "requirement": "M",
                "maxUse": "1",
                "sequence": "2500",
                "notes": [
                    "Required when the location of health care service is different than that carried in Loop ID-2010AA (Billing Provider).\nIf not required by this implementation guide, do not send.",
                    "When an organization health care provider's NPI is provided to identify the Service Location, the organization health care provider must be external to the entity identified as the Billing Provider (for example, reference lab). It is not permissible to report an organization health care provider NPI as the Service Location if the entity being identified is a component (for example, subpart) of the Billing Provider. In that case, the subpart must be the Billing Provider.",
                    "The purpose of this loop is to identify specifically where the service was rendered. When reporting ambulance services, do not use this loop. Use Loop ID-2310E - Ambulance Pick-up Location and Loop ID-2310F - Ambulance Drop-off Location.",
                    "Information in Loop ID-2310 applies to the entire claim unless overridden on a service line by the presence of Loop ID-2420 with the same value in NM101."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "N3",
                "name": "Service Facility Location Address",
                "purpose": "To specify the location of the named party",
                "requirement": "M",
                "maxUse": "1",
                "sequence": "2650",
                "notes": [
                    "If service facility location is in an area where there are no street addresses, enter a description of where the service was rendered (for example, \"crossroad of State Road 34 and 45\" or \"Exit near Mile marker 265 on Interstate 80\".)"
                ]
            },
            {
                "kind": "segment",
                "segmentId": "N4",
                "name": "Service Facility Location City, State, ZIP Code",
                "purpose": "To specify the geographic place of the named party",
                "requirement": "M",
                "maxUse": "1",
                "sequence": "2700"
            },
            {
                "kind": "segment",
                "segmentId": "REF",
                "name": "Service Facility Location Secondary Identification",
                "purpose": "To specify identifying information",
                "requirement": "O",
                "maxUse": "3",
                "sequence": "2710",
                "notes": [
                    "Required prior to the mandated HIPAA National Provider Identifier (NPI) implementation date when an identification number other than the NPI is necessary for the receiver to identify the provider.\nOR\nRequired on or after the mandated NPI Implementation Date when NM109 in this loop is not used and an identification number other than the NPI is necessary for the receiver to identify the provider.\nIf not required by this implementation guide, do not send."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "PER",
                "name": "Service Facility Contact Information",
                "purpose": "To identify a person or office to whom administrative communications should be directed",
                "requirement": "O",
                "maxUse": "1",
                "sequence": "2750",
                "notes": [
                    "Required for Property and Casualty claims when this information is different than the information provided in Loop ID-1000A Submitter EDI Contact Information PER Segment, and Loop ID-2010AA Billing Provider Contact Information PER segment and when deemed necessary by the submitter.\nIf not required by this implementation guide, do not send.",
                    "When the communication number represents a telephone number in the United States and other countries using the North American Dialing Plan (for voice, data, fax, etc.), the communication number must always include the area code and phone number using the format AAABBBCCCC where AAA is the area code, BBB is the telephone number prefix, and CCCC is the telephone number. Therefore, the following telephone number (555) 555-1234 would be represented as 5555551234. Do not submit long distance access numbers, such as \"1\", in the telephone number. Telephone extensions, when applicable, must be submitted in the next element immediately following the telephone number. When submitting telephone extensions, only submit the numeric extension. Do not include data that indicates an extension, such as \"ext\" or \"x-\"."
                ]
            },
            {
                "kind": "loop",
                "loopId": "2310D",
                "level": null,
                "requirement": "O",
                "repeat": "1",
                "sequence": "2500"
            },
            {
                "kind": "segment",
                "segmentId": "NM1",
                "name": "Supervising Provider Name",
                "purpose": "To supply the full name of an individual or organizational entity",
                "requirement": "M",
                "maxUse": "1",
                "sequence": "2500",
                "notes": [
                    "Required when the rendering provider is supervised by a physician. If not required by this implementation guide, do not send.",
                    "Information in Loop ID-2310 applies to the entire claim unless overridden on a service line by the presence of Loop ID-2420 with the same value in NM101."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "REF",
                "name": "Supervising Provider Secondary Identification",
                "purpose": "To specify identifying information",
                "requirement": "O",
                "maxUse": "4",
                "sequence": "2710",
                "notes": [
                    "Required prior to the mandated HIPAA National Provider Identifier (NPI) implementation date when an identification number other than the NPI is necessary for the receiver to identify the provider.\nOR\nRequired on or after the mandated NPI implementation date when the entity is not a Health Care provider (a.k.a. an atypical provider), and an identifier is necessary for the claims processor to identify the entity.\nIf not required by this implementation guide, do not send."
                ]
            },
            {
                "kind": "loop",
                "loopId": "2310E",
                "level": null,
                "requirement": "O",
                "repeat": "1",
                "sequence": "2500"
            },
            {
                "kind": "segment",
                "segmentId": "NM1",
                "name": "Ambulance Pick-up Location",
                "purpose": "To supply the full name of an individual or organizational entity",
                "requirement": "M",
                "maxUse": "1",
                "sequence": "2500",
                "notes": [
                    "Required when billing for ambulance or non-emergency transportation services. If not required by this implementation guide, do not send.",
                    "Information in Loop ID-2310 applies to the entire claim unless overridden on a service line by the presence of Loop ID-2420 with the same value in NM101."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "N3",
                "name": "Ambulance Pick-up Location Address",
                "purpose": "To specify the location of the named party",
                "requirement": "M",
                "maxUse": "1",
                "sequence": "2650",
                "notes": [
                    "If the ambulance pickup location is in an area where there are no street addresses, enter a description of where the service was rendered (for example, \"crossroad of State Road 34 and 45\" or \"Exit near Mile marker 265 on Interstate 80\".)"
                ]
            },
            {
                "kind": "segment",
                "segmentId": "N4",
                "name": "Ambulance Pick-up Location City, State, ZIP Code",
                "purpose": "To specify the geographic place of the named party",
                "requirement": "M",
                "maxUse": "1",
                "sequence": "2700"
            },
            {
                "kind": "loop",
                "loopId": "2310F",
                "level": null,
                "requirement": "O",
                "repeat": "1",
                "sequence": "2500"
            },
            {
                "kind": "segment",
                "segmentId": "NM1",
                "name": "Ambulance Drop-off Location",
                "purpose": "To supply the full name of an individual or organizational entity",
                "requirement": "M",
                "maxUse": "1",
                "sequence": "2500",
                "notes": [
                    "Required when billing for ambulance or non-emergency transportation services. If not required by this implementation guide, do not send.",
                    "Information in Loop ID-2310 applies to the entire claim unless overridden on a service line by the presence of Loop ID-2420 with the same value in NM101."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "N3",
                "name": "Ambulance Drop-off Location Address",
                "purpose": "To specify the location of the named party",
                "requirement": "M",
                "maxUse": "1",
                "sequence": "2650"
            },
            {
                "kind": "segment",
                "segmentId": "N4",
                "name": "Ambulance Drop-off Location City, State, ZIP Code",
                "purpose": "To specify the geographic place of the named party",
                "requirement": "M",
                "maxUse": "1",
                "sequence": "2700"
            },
            {
                "kind": "loop",
                "loopId": "2320",
                "level": null,
                "requirement": "O",
                "repeat": "10",
                "sequence": "2900"
            },
            {
                "kind": "segment",
                "segmentId": "SBR",
                "name": "Other Subscriber Information",
                "purpose": "To record information specific to the primary insured and the insurance carrier for that insured",
                "requirement": "M",
                "maxUse": "1",
                "sequence": "2900",
                "notes": [
                    "Required when other payers are known to potentially be involved in paying on this claim. If not required by this implementation guide, do not send.",
                    "All information contained in Loop ID-2320 applies only to the payer identified in Loop ID-2330B of this iteration of Loop ID-2320. It is specific only to that payer. If information for an additional payer is necessary, repeat Loop ID-2320 with its respective 2330 Loops.;",
                    "See Crosswalking COB Data Elements section for more information on handling COB in the 837."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "CAS",
                "name": "Claim Level Adjustments",
                "purpose": "To supply adjustment reason codes and amounts as needed for an entire claim or for a particular service within the claim being paid",
                "requirement": "O",
                "maxUse": "5",
                "sequence": "2950",
                "notes": [
                    "Required when the claim has been adjudicated by the payer identified in this loop, and the claim has claim level adjustment information. If not required by this implementation guide, do not send.",
                    "Submitters must use this CAS segment to report prior payers' claim level adjustments that cause the amount paid to differ from the amount originally charged.",
                    "Only one Group Code is allowed per CAS. If it is necessary to send more than one Group Code at the claim level, repeat the CAS segment.",
                    "Codes and associated amounts must come from either paper remittance  advice or 835s (Electronic Remittance Advice) received on the claim.  When the information originates from a paper remittance advice that does not use the standard Claim Adjustment Reason Codes, the paper values must be converted to standard Claim Adjustment Reason Codes.;",
                    "A single CAS segment contains six repetitions of the \"adjustment trio\" composed of adjustment reason code, adjustment amount, and adjustment quantity. These six adjustment trios are used to report up to six adjustments related to a particular Claim Adjustment Group Code (CAS01). The first non-zero adjustment is reported in the first adjustment trio (CAS02-CAS04). If there is a second non-zero adjustment, it is reported in the second adjustment trio (CAS05-CAS07), and so on through the sixth adjustment trio (CAS17-CAS19)."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "AMT",
                "name": "Coordination of Benefits (COB) Payer Paid Amount",
                "purpose": "To indicate the total monetary amount",
                "requirement": "O",
                "maxUse": "1",
                "sequence": "3000",
                "notes": [
                    "Required when the claim has been adjudicated by the payer identified in Loop ID-2330B of this loop.\nOR\nRequired when Loop ID-2010AC is present. In this case, the claim is a post payment recovery claim submitted by a subrogated Medicaid agency.\nIf not required by this implementation guide, do not send.;"
                ]
            },
            {
                "kind": "segment",
                "segmentId": "AMT",
                "name": "Coordination of Benefits (COB) Total Non-Covered Amount",
                "purpose": "To indicate the total monetary amount",
                "requirement": "O",
                "maxUse": "1",
                "sequence": "3000",
                "notes": [
                    "Required when the destination payer's cost avoidance policy allows providers to bypass claim submission to the otherwise prior payer identified in Loop ID-2330B. If not required by this implementation guide, do not send.",
                    "When this segment is used, the amount reported in AMT02 must equal the total claim charge amount reported in CLM02. Neither the prior payer paid AMT, nor any CAS segments are used as this claim has not been adjudicated by this payer."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "AMT",
                "name": "Remaining Patient Liability",
                "purpose": "To indicate the total monetary amount",
                "requirement": "O",
                "maxUse": "1",
                "sequence": "3000",
                "notes": [
                    "Required when the Other Payer identified in Loop ID-2330B (of this iteration of Loop ID-2320) has adjudicated this claim and provided claim level information only.\nOR\nRequired when the Other Payer identified in Loop ID-2330B (of this iteration of Loop ID-2320) has adjudicated this claim and the provider received a paper remittance advice and the provider does not have the ability to report line item information.\nIf not required by this implementation guide, do not send.",
                    "In the judgment of the provider, this is the remaining amount to be paid after adjudication by the Other Payer identified in Loop ID-2330B of this iteration of Loop ID-2320.",
                    "This segment is only used in provider submitted claims. It is not used in Payer-to-Payer Coordination of Benefits (COB).",
                    "This segment is not used if the line level (Loop ID-2430) Remaining Patient Liability AMT segment is used for this Other Payer."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "OI",
                "name": "Other Insurance Coverage Information",
                "purpose": "To specify information associated with other health insurance coverage",
                "requirement": "M",
                "maxUse": "1",
                "sequence": "3100",
                "notes": [
                    "All information contained in the OI segment applies only to the payer identified in Loop ID-2330B in this iteration of Loop ID-2320."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "MOA",
                "name": "Outpatient Adjudication Information",
                "purpose": "To convey claim-level data related to the adjudication of Medicare claims not related to an inpatient setting",
                "requirement": "O",
                "maxUse": "1",
                "sequence": "3200",
                "notes": [
                    "Required when outpatient adjudication information is reported in the remittance advice\nOR\nRequired when it is necessary to report remark codes.\nIf not required by this implementation guide, do not send."
                ]
            },
            {
                "kind": "loop",
                "loopId": "2330A",
                "level": null,
                "requirement": "M",
                "repeat": "1",
                "sequence": "3250"
            },
            {
                "kind": "segment",
                "segmentId": "NM1",
                "name": "Other Subscriber Name",
                "purpose": "To supply the full name of an individual or organizational entity",
                "requirement": "M",
                "maxUse": "1",
                "sequence": "3250",
                "notes": [
                    "If the patient can be uniquely identified to the Other Payer indicated  in this iteration of Loop ID-2320 by a unique Member Identification Number, then the patient is the subscriber or is considered to be the subscriber and is identified in this Other Subscriber's Name Loop ID-2330A.;",
                    "If the patient is a dependent of the subscriber for this other coverage and cannot be uniquely identified to the Other Payer indicated in this iteration of Loop ID-2320 by a unique Member Identification Number, then the subscriber for this other coverage is identified in this Other Subscriber's Name Loop ID-2330A.",
                    "See Crosswalking COB Data Elements section for more information on handling COB in the 837."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "N3",
                "name": "Other Subscriber Address",
                "purpose": "To specify the location of the named party",
                "requirement": "O",
                "maxUse": "1",
                "sequence": "3320",
                "notes": [
                    "Required when the information is available. If not required by this implementation guide, do not send."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "N4",
                "name": "Other Subscriber City, State, ZIP Code",
                "purpose": "To specify the geographic place of the named party",
                "requirement": "O",
                "maxUse": "1",
                "sequence": "3400",
                "notes": [
                    "Required when the information is available. If not required by this implementation guide, do not send."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "REF",
                "name": "Other Subscriber Secondary Identification",
                "purpose": "To specify identifying information",
                "requirement": "O",
                "maxUse": "1",
                "sequence": "3550",
                "notes": [
                    "Required when an additional identification number to that provided in NM109 of this loop is necessary for the claim processor to identify the entity. If not required by this implementation guide, do not send."
                ]
            },
            {
                "kind": "loop",
                "loopId": "2330B",
                "level": null,
                "requirement": "M",
                "repeat": "1",
                "sequence": "3250"
            },
            {
                "kind": "segment",
                "segmentId": "NM1",
                "name": "Other Payer Name",
                "purpose": "To supply the full name of an individual or organizational entity",
                "requirement": "M",
                "maxUse": "1",
                "sequence": "3250",
                "notes": [
                    "See Crosswalking COB Data Elements section for more information on handling COB in the 837."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "N3",
                "name": "Other Payer Address",
                "purpose": "To specify the location of the named party",
                "requirement": "O",
                "maxUse": "1",
                "sequence": "3320",
                "notes": [
                    "Required when the payer address is available and the submitter intends for the claim to be printed on paper at the next EDI location (for example, a clearinghouse). If not required by this implementation guide, do not send."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "N4",
                "name": "Other Payer City, State, ZIP Code",
                "purpose": "To specify the geographic place of the named party",
                "requirement": "O",
                "maxUse": "1",
                "sequence": "3400",
                "notes": [
                    "Required when the payer address is available and the submitter intends for the claim to be printed on paper at the next EDI location (for example, a clearinghouse). If not required by this implementation guide, do not send."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "DTP",
                "name": "Claim Check or Remittance Date",
                "purpose": "To specify any or all of a date, a time, or a time period",
                "requirement": "O",
                "maxUse": "1",
                "sequence": "3450",
                "notes": [
                    "Required when the payer identified in this loop has previously  adjudicated the claim and Loop ID-2430, Line Check or Remittance Date,  is not used. If not required by this implementation guide, do not send.;"
                ]
            },
            {
                "kind": "segment",
                "segmentId": "REF",
                "name": "Other Payer Secondary Identifier",
                "purpose": "To specify identifying information",
                "requirement": "O",
                "maxUse": "2",
                "sequence": "3550",
                "notes": [
                    "Required when an additional identification number to that provided in the NM109 of this loop is necessary to identify the entity.\nIf not required by this implementation guide, do not send."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "REF",
                "name": "Other Payer Prior Authorization Number",
                "purpose": "To specify identifying information",
                "requirement": "O",
                "maxUse": "1",
                "sequence": "3550",
                "notes": [
                    "Required when the payer identified in this loop has assigned a prior authorization number to this claim.\nIf not required by this implementation guide, do not send."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "REF",
                "name": "Other Payer Referral Number",
                "purpose": "To specify identifying information",
                "requirement": "O",
                "maxUse": "1",
                "sequence": "3550",
                "notes": [
                    "Required when the payer identified in this loop has assigned a referral number to this claim.\nIf not required by this implementation guide, do not send."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "REF",
                "name": "Other Payer Claim Adjustment Indicator",
                "purpose": "To specify identifying information",
                "requirement": "O",
                "maxUse": "1",
                "sequence": "3550",
                "notes": [
                    "Required when the claim is being sent in the payer-to-payer COB model, \nAND\nthe destination payer is secondary to the payer identified in this Loop ID-2330B, \nAND\nthe payer identified in this Loop ID-2330B has re-adjudicated the claim.\nIf not required by this implementation guide, do not send."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "REF",
                "name": "Other Payer Claim Control Number",
                "purpose": "To specify identifying information",
                "requirement": "O",
                "maxUse": "1",
                "sequence": "3550",
                "notes": [
                    "Required when it is necessary to identify the Other Payer's Claim Control Number in a payer-to-payer COB situation.\nOR\nRequired when the Other Payer's Claim Control Number is available.\nIf not required by this implementation guide, do not send."
                ]
            },
            {
                "kind": "loop",
                "loopId": "2330C",
                "level": null,
                "requirement": "O",
                "repeat": "2",
                "sequence": "3250"
            },
            {
                "kind": "segment",
                "segmentId": "NM1",
                "name": "Other Payer Referring Provider",
                "purpose": "To supply the full name of an individual or organizational entity",
                "requirement": "M",
                "maxUse": "1",
                "sequence": "3250",
                "notes": [
                    "See Crosswalking COB Data Elements section for more information on handling COB in the 837.",
                    "Required prior to the mandated implementation of the HIPAA National Provider Identifier (NPI) rule when the provider in the corresponding Loop ID-2310 is sent and one or more additional payer-specific provider identification numbers are required by this non-destination payer (Loop ID-2330B) to identify the provider.\nOR\nRequired after the mandated implementation of the NPI rule for providers who are not Health Care Providers when the provider is sent in the corresponding Loop ID-2310 and one or more additional payer-specific provider identification numbers are required by this non-destination payer (Loop ID-2330B) to identify the provider.\nIf not required by this implementation guide, do not send."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "REF",
                "name": "Other Payer Referring Provider Secondary Identification",
                "purpose": "To specify identifying information",
                "requirement": "M",
                "maxUse": "3",
                "sequence": "3550",
                "notes": [
                    "Non-destination (COB) payer's provider identification number(s).",
                    "See Crosswalking COB Data Elements section for more information on handling COB in the 837."
                ]
            },
            {
                "kind": "loop",
                "loopId": "2330D",
                "level": null,
                "requirement": "O",
                "repeat": "1",
                "sequence": "3250"
            },
            {
                "kind": "segment",
                "segmentId": "NM1",
                "name": "Other Payer Rendering Provider",
                "purpose": "To supply the full name of an individual or organizational entity",
                "requirement": "M",
                "maxUse": "1",
                "sequence": "3250",
                "notes": [
                    "See Crosswalking COB Data Elements section for more information on handling COB in the 837.",
                    "Required prior to the mandated implementation of the HIPAA National Provider Identifier (NPI) rule when the provider in the corresponding Loop ID-2310 is sent and one or more additional payer-specific provider identification numbers are required by this non-destination payer (Loop ID-2330B) to identify the provider.\nOR\nRequired after the mandated implementation of the NPI rule for providers who are not Health Care Providers when the provider is sent in the corresponding Loop ID-2310 and one or more additional payer-specific provider identification numbers are required by this non-destination payer (Loop ID-2330B) to identify the provider.\nIf not required by this implementation guide, do not send."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "REF",
                "name": "Other Payer Rendering Provider Secondary Identification",
                "purpose": "To specify identifying information",
                "requirement": "M",
                "maxUse": "3",
                "sequence": "3550",
                "notes": [
                    "Required when an additional identification number to that provided in NM109 of this loop is necessary for the claim processor to identify the entity. If not required by this implementation guide, do not send.",
                    "See Crosswalking COB Data Elements section for more information on handling COB in the 837."
                ]
            },
            {
                "kind": "loop",
                "loopId": "2330E",
                "level": null,
                "requirement": "O",
                "repeat": "1",
                "sequence": "3250"
            },
            {
                "kind": "segment",
                "segmentId": "NM1",
                "name": "Other Payer Service Facility Location",
                "purpose": "To supply the full name of an individual or organizational entity",
                "requirement": "M",
                "maxUse": "1",
                "sequence": "3250",
                "notes": [
                    "See Crosswalking COB Data Elements section for more information on handling COB in the 837.",
                    "Required prior to the mandated implementation of the HIPAA National Provider Identifier (NPI) rule when the provider in the corresponding Loop ID-2310 is sent and one or more additional payer-specific provider identification numbers are required by this non-destination payer (Loop ID-2330B) to identify the provider.\nOR\nRequired after the mandated implementation of the NPI rule for providers who are not Health Care Providers when the provider is sent in the corresponding Loop ID-2310 and one or more additional payer-specific provider identification numbers are required by this non-destination payer (Loop ID-2330B) to identify the provider.\nIf not required by this implementation guide, do not send."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "REF",
                "name": "Other Payer Service Facility Location Secondary Identification",
                "purpose": "To specify identifying information",
                "requirement": "M",
                "maxUse": "3",
                "sequence": "3550"
            },
            {
                "kind": "loop",
                "loopId": "2330F",
                "level": null,
                "requirement": "O",
                "repeat": "1",
                "sequence": "3250"
            },
            {
                "kind": "segment",
                "segmentId": "NM1",
                "name": "Other Payer Supervising Provider",
                "purpose": "To supply the full name of an individual or organizational entity",
                "requirement": "M",
                "maxUse": "1",
                "sequence": "3250",
                "notes": [
                    "See Crosswalking COB Data Elements section for more information on handling COB in the 837.",
                    "Required prior to the mandated implementation of the HIPAA National Provider Identifier (NPI) rule when the provider in the corresponding Loop ID-2310 is sent and one or more additional payer-specific provider identification numbers are required by this non-destination payer (Loop ID-2330B) to identify the provider.\nOR\nRequired after the mandated implementation of the NPI rule for providers who are not Health Care Providers when the provider is sent in the corresponding Loop ID-2310 and one or more additional payer-specific provider identification numbers are required by this non-destination payer (Loop ID-2330B) to identify the provider.\nIf not required by this implementation guide, do not send."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "REF",
                "name": "Other Payer Supervising Provider Secondary Identification",
                "purpose": "To specify identifying information",
                "requirement": "M",
                "maxUse": "3",
                "sequence": "3550"
            },
            {
                "kind": "loop",
                "loopId": "2330G",
                "level": null,
                "requirement": "O",
                "repeat": "1",
                "sequence": "3250"
            },
            {
                "kind": "segment",
                "segmentId": "NM1",
                "name": "Other Payer Billing Provider",
                "purpose": "To supply the full name of an individual or organizational entity",
                "requirement": "M",
                "maxUse": "1",
                "sequence": "3250",
                "notes": [
                    "Required prior to the mandated implementation of the HIPAA National Provider Identifier (NPI) rule when the provider in the corresponding Loop ID-2310 is sent and one or more additional payer-specific provider identification numbers are required by this non-destination payer (Loop ID-2330B) to identify the provider.\nOR\nRequired after the mandated implementation of the NPI rule for providers who are not Health Care Providers when the provider is sent in the corresponding Loop ID-2310 and one or more additional payer-specific provider identification numbers are required by this non-destination payer (Loop ID-2330B) to identify the provider.\nIf not required by this implementation guide, do not send.",
                    "See Crosswalking COB Data Elements section for more information on handling COB in the 837."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "REF",
                "name": "Other Payer Billing Provider Secondary Identification",
                "purpose": "To specify identifying information",
                "requirement": "M",
                "maxUse": "2",
                "sequence": "3550",
                "notes": [
                    "See Crosswalking COB Data Elements section for more information on handling COB in the 837."
                ]
            },
            {
                "kind": "loop",
                "loopId": "2400",
                "level": null,
                "requirement": "M",
                "repeat": "50",
                "sequence": "3650"
            },
            {
                "kind": "segment",
                "segmentId": "LX",
                "name": "Service Line Number",
                "purpose": "To reference a line number in a transaction set",
                "requirement": "M",
                "maxUse": "1",
                "sequence": "3650",
                "notes": [
                    "The LX functions as a line counter.",
                    "The Service Line LX segment must begin with one and is incremented by one for each additional service line of a claim.",
                    "LX01 is used to indicate bundling in SVD06 in the Line Item Adjudication loop. See Section 1.4.1.2 for more information on bundling and unbundling."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "SV1",
                "name": "Professional Service",
                "purpose": "To specify the service line item detail for a health care professional",
                "requirement": "M",
                "maxUse": "1",
                "sequence": "3700"
            },
            {
                "kind": "segment",
                "segmentId": "SV5",
                "name": "Durable Medical Equipment Service",
                "purpose": "To specify the claim service detail for durable medical equipment",
                "requirement": "O",
                "maxUse": "1",
                "sequence": "4000",
                "notes": [
                    "Required when necessary to report both the rental and purchase price information for durable medical equipment. This is not used for claims where the provider is reporting only the rental price or only the purchase price. If not required by this implementation guide, do not send."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "PWK",
                "name": "Line Supplemental Information",
                "purpose": "To identify the type or transmission or both of paperwork or supporting information",
                "requirement": "O",
                "maxUse": "10",
                "sequence": "4200",
                "notes": [
                    "Required when there is a paper attachment following this claim.\nOR\nRequired when attachments are sent electronically (PWK02 = EL) but are transmitted in another functional group (for example, 275) rather than by paper. PWK06 is then used to identify the attached electronic documentation. The number in PWK06 is carried in the TRN of the electronic attachment.\nOR\nRequired when the provider deems it necessary to identify additional information that is being held at the provider's office and is available upon request by the payer (or appropriate entity), but the information is not being submitted with the claim. Use the value of \"AA\" in PWK02 to convey this specific use of the PWK segment.\nIf not required by this implementation guide, do not send."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "PWK",
                "name": "Durable Medical Equipment Certificate of Medical Necessity Indicator",
                "purpose": "To identify the type or transmission or both of paperwork or supporting information",
                "requirement": "O",
                "maxUse": "1",
                "sequence": "4200",
                "notes": [
                    "Required on claims that include a Durable Medical Equipment Regional Carrier (DMERC) Certificate of Medical Necessity (CMN). If not required by this implementation guide, do not send.;"
                ]
            },
            {
                "kind": "segment",
                "segmentId": "CR1",
                "name": "Ambulance Transport Information",
                "purpose": "To supply information related to the ambulance service rendered to a patient",
                "requirement": "O",
                "maxUse": "1",
                "sequence": "4250",
                "notes": [
                    "Required on ambulance transport services when the information applicable to any one of the segment's elements is different than the information reported in the CR1 at the claim level (Loop ID-2300). If not required by this implementation guide, do not send."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "CR3",
                "name": "Durable Medical Equipment Certification",
                "purpose": "To supply information regarding a physician's certification for durable medical equipment",
                "requirement": "O",
                "maxUse": "1",
                "sequence": "4350",
                "notes": [
                    "Required when a Durable Medical Equipment Regional Carrier Certificate of Medical Necessity (DMERC CMN) or a DMERC Information Form (DIF) or Oxygen Therapy Certification is included on this service line.\nIf not required by this implementation guide, do not send."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "CRC",
                "name": "Ambulance Certification",
                "purpose": "To supply information on conditions",
                "requirement": "O",
                "maxUse": "3",
                "sequence": "4500",
                "notes": [
                    "The maximum number of CRC segments which can occur per Loop ID-2400 is 3. Submitters are free to mix and match the three types of service line level CRC segments shown in this implementation guide to meet their billing or reporting needs but no more than a total of 3 CRC segments per Loop ID-2400 are allowed.",
                    "Required on ambulance transport services when the information applicable to any one of the segment's elements is different than the information reported in the Ambulance Certification CRC at the claim level (Loop ID-2300). If not required by this implementation guide, do not send."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "CRC",
                "name": "Hospice Employee Indicator",
                "purpose": "To supply information on conditions",
                "requirement": "O",
                "maxUse": "1",
                "sequence": "4500",
                "notes": [
                    "Required on all Medicare claims involving physician services to hospice patients. If not required by this implementation guide, do not send.",
                    "The maximum number of CRC segments which can occur per Loop ID-2400 is 3. Submitters are free to mix and match the three types of service line level CRC segments shown in this implementation guide to meet their billing or reporting needs but no more than a total of 3 CRC segments per Loop ID-2400 are allowed.",
                    "The example shows the method used to indicate whether the rendering provider is an employee of the hospice."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "CRC",
                "name": "Condition Indicator/Durable Medical Equipment",
                "purpose": "To supply information on conditions",
                "requirement": "O",
                "maxUse": "1",
                "sequence": "4500",
                "notes": [
                    "Required when a Durable Medical Equipment Regional Carrier Certificate of Medical Necessity (DMERC CMN) or a DMERC Information Form (DIF), or Oxygen Therapy Certification is included on this service line and the information is necessary for adjudication.\nIf not required by this implementation guide, do not send.",
                    "The maximum number of CRC segments which can occur per Loop ID-2400 is 3. Submitters are free to mix and match the three types of service line level CRC segments shown in this implementation guide to meet their billing or reporting needs but no more than a total of 3 CRC segments per Loop ID-2400 are allowed.",
                    "The first example shows a case where an item billed was not a replacement item."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "DTP",
                "name": "Date - Service Date",
                "purpose": "To specify any or all of a date, a time, or a time period",
                "requirement": "M",
                "maxUse": "1",
                "sequence": "4550",
                "notes": [
                    "In cases where a drug is being billed on a service line, date range may be used to indicate drug duration for which the drug supply will be used by the patient. The difference in dates, including both the begin and end dates, are the days supply of the drug. Example: 20000101 - 20000107 (1/1/00 to 1/7/00) is used for a 7 day supply where the first day of the drug used by the patient is 1/1/00. In the event a drug is administered on less than a daily basis (for example, every other day) the date range would include the entire period during which the drug was supplied, including the last day the drug was used. Example: 20000101 - 20000108 (1/1/00 to 1/8/00) is used for an 8 days supply where the prescription is written for Q48 (every 48 hours), four doses of the drug are dispensed and the first dose is used on 1/1/00."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "DTP",
                "name": "Date - Prescription Date",
                "purpose": "To specify any or all of a date, a time, or a time period",
                "requirement": "O",
                "maxUse": "1",
                "sequence": "4550",
                "notes": [
                    "Required when a drug is billed for this line and a prescription was written (or otherwise communicated by the prescriber if not written). If not required by this implementation guide, do not send."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "DTP",
                "name": "DATE - Certification Revision/Recertification Date",
                "purpose": "To specify any or all of a date, a time, or a time period",
                "requirement": "O",
                "maxUse": "1",
                "sequence": "4550",
                "notes": [
                    "Required when CR301 (DMERC Certification) = \"R\" or \"S\". If not required by this implementation guide, do not send."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "DTP",
                "name": "Date - Begin Therapy Date",
                "purpose": "To specify any or all of a date, a time, or a time period",
                "requirement": "O",
                "maxUse": "1",
                "sequence": "4550",
                "notes": [
                    "Required when a Durable Medical Equipment Regional Carrier Certificate of Medical Necessity (DMERC CMN) or DMERC Information Form (DIF), or Oxygen Therapy Certification is included on this service line. If not required by this implementation guide, do not send."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "DTP",
                "name": "Date - Last Certification Date",
                "purpose": "To specify any or all of a date, a time, or a time period",
                "requirement": "O",
                "maxUse": "1",
                "sequence": "4550",
                "notes": [
                    "Required when a Durable Medical Equipment Regional Carrier Certificate of Medical Necessity (DMERC CMN), DMERC Information Form (DIF), or Oxygen Therapy Certification is included on this service line. If not required by this implementation guide, do not send.",
                    "This is the date the ordering physician signed the CMN or Oxygen Therapy Certification, or the date the supplier signed the DMERC Information Form (DIF)."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "DTP",
                "name": "Date - Last Seen Date",
                "purpose": "To specify any or all of a date, a time, or a time period",
                "requirement": "O",
                "maxUse": "1",
                "sequence": "4550",
                "notes": [
                    "Required when a claim involves physician services for routine foot care; and is different than the date listed at the claim  level and is known to impact the payer's adjudication process. If not required by this implementation guide, do not send.;"
                ]
            },
            {
                "kind": "segment",
                "segmentId": "DTP",
                "name": "Date - Test Date",
                "purpose": "To specify any or all of a date, a time, or a time period",
                "requirement": "O",
                "maxUse": "2",
                "sequence": "4550",
                "notes": [
                    "Required on initial EPO claims service lines for dialysis patients when test results are being billed or reported. If not required by this implementation guide, do not send."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "DTP",
                "name": "Date - Shipped Date",
                "purpose": "To specify any or all of a date, a time, or a time period",
                "requirement": "O",
                "maxUse": "1",
                "sequence": "4550",
                "notes": [
                    "Required when billing or reporting shipped products. If not required by this implementation guide, do not send."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "DTP",
                "name": "Date - Last X-ray Date",
                "purpose": "To specify any or all of a date, a time, or a time period",
                "requirement": "O",
                "maxUse": "1",
                "sequence": "4550",
                "notes": [
                    "Required when claim involves spinal manipulation and an x-ray was taken and is different than information at the claim level (Loop ID-2300). If not required by this implementation guide, do not send."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "DTP",
                "name": "Date - Initial Treatment Date",
                "purpose": "To specify any or all of a date, a time, or a time period",
                "requirement": "O",
                "maxUse": "1",
                "sequence": "4550",
                "notes": [
                    "Required when the Initial Treatment Date is known to impact adjudication for claims involving spinal manipulation, physcial therapy, occupational therapy, or speech language pathology and when different from what is reported at the claim level. If not required by this implementation guide, do not send."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "QTY",
                "name": "Ambulance Patient Count",
                "purpose": "To specify quantity information",
                "requirement": "O",
                "maxUse": "1",
                "sequence": "4600",
                "notes": [
                    "Required when more than one patient is transported in the same vehicle for Ambulance or non-emergency transportation services. If not required by this implementation guide, do not send.",
                    "The QTY02 is the only place to report the number of patients when there are multiple patients transported."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "QTY",
                "name": "Obstetric Anesthesia Additional Units",
                "purpose": "To specify quantity information",
                "requirement": "O",
                "maxUse": "1",
                "sequence": "4600",
                "notes": [
                    "Required in conjunction with anesthesia for obstetric services when the anesthesia provider chooses to report additional complexity beyond the normal services reflected by the procedure base units and anesthesia time.\nIf not required by this implementation guide, do not send."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "MEA",
                "name": "Test Result",
                "purpose": "To specify physical measurements or counts, including dimensions, tolerances, variances, and weights\n\n(See Figures Appendix for example of use of C001)",
                "requirement": "O",
                "maxUse": "5",
                "sequence": "4620",
                "notes": [
                    "Required on Dialysis related service lines for ESRD. Use R1, R2, R3, or R4 to qualify the Hemoglobin, Hematocrit, Epoetin Starting Dosage, and Creatinine test results. \nOR\n Required on DMERC service lines to report the Patient's Height from the Certificate of Medical Necessity (CMN). Use HT qualifier.\nIf not required by this implementation guide, do not send."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "CN1",
                "name": "Contract Information",
                "purpose": "To specify basic data about the contract or contract line item",
                "requirement": "O",
                "maxUse": "1",
                "sequence": "4650",
                "notes": [
                    "The developers of this implementation guide note that the CN1 segment is for use only for post-adjudicated claims, which do not meet the definition of a health care claim under HIPAA. Consequently, at the time of this writing, the CN1 segment is for non-HIPAA use only.",
                    "Required when the submitter is contractually obligated to supply this information on post-adjudicated claims. If not required by this implementation guide, do not send."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "REF",
                "name": "Repriced Line Item Reference Number",
                "purpose": "To specify identifying information",
                "requirement": "O",
                "maxUse": "1",
                "sequence": "4700",
                "notes": [
                    "Required when a repricing (pricing) organization needs to have an identifying number on the service line in their submission to their payer organization. This segment is not completed by providers. If not required by this implementation guide, do not send."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "REF",
                "name": "Adjusted Repriced Line Item Reference Number",
                "purpose": "To specify identifying information",
                "requirement": "O",
                "maxUse": "1",
                "sequence": "4700",
                "notes": [
                    "Required when a repricing (pricing) organization needs to have an identifying number on an adjusted service line in their submission to their payer organization. This segment is not completed by providers. If not required by this implementation guide, do not send."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "REF",
                "name": "Prior Authorization",
                "purpose": "To specify identifying information",
                "requirement": "O",
                "maxUse": "5",
                "sequence": "4700",
                "notes": [
                    "Required when service line involved a prior authorization number that is different than the number reported at the claim level (Loop ID-2300).\nIf not required by this implementation guide, do not send.",
                    "When it is necessary to report one or more non-destination payer Prior Authorization Numbers, the composite data element in REF04 is used to identify the payer which assigned this number."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "REF",
                "name": "Line Item Control Number",
                "purpose": "To specify identifying information",
                "requirement": "O",
                "maxUse": "1",
                "sequence": "4700",
                "notes": [
                    "Required when the submitter needs a line item control number for subsequent communications to or from the payer. If not required by this implementation guide, do not send.",
                    "The line item control number must be unique within a patient control number (CLM01). Payers are required to return this number in the remittance advice transaction (835) if the provider sends it to them in the 837 and adjudication is based upon line item detail regardless of whether bundling or unbundling has occurred.",
                    "Submitters are STRONGLY encouraged to routinely send a unique line item control number on all service lines, particularly if the submitter automatically posts their remittance advice. Submitting a unique line item control number allows the capability to automatically post by service line."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "REF",
                "name": "Mammography Certification Number",
                "purpose": "To specify identifying information",
                "requirement": "O",
                "maxUse": "1",
                "sequence": "4700",
                "notes": [
                    "Required when mammography services are rendered by a certified mammography provider and the mammography certification number is different than that sent in Loop ID-2300. If not required by this implementation guide, do not send."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "REF",
                "name": "Clinical Laboratory Improvement Amendment (CLIA) Number",
                "purpose": "To specify identifying information",
                "requirement": "O",
                "maxUse": "1",
                "sequence": "4700",
                "notes": [
                    "Required for all CLIA certified facilities performing CLIA covered laboratory services and the number is different than the CLIA number reported at the claim level (Loop ID-2300). If not required by this implementation guide, do not send.;"
                ]
            },
            {
                "kind": "segment",
                "segmentId": "REF",
                "name": "Referring Clinical Laboratory Improvement Amendment (CLIA) Facility Identification",
                "purpose": "To specify identifying information",
                "requirement": "O",
                "maxUse": "1",
                "sequence": "4700",
                "notes": [
                    "Required for claims for any laboratory that referred tests to another laboratory covered by the CLIA Act that is billed on this line. If not required by this implementation guide, do not send."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "REF",
                "name": "Immunization Batch Number",
                "purpose": "To specify identifying information",
                "requirement": "O",
                "maxUse": "1",
                "sequence": "4700",
                "notes": [
                    "Required when mandated by state or federal law or regulations to report an Immunization Batch Number. If not required by this implementation guide, do not send."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "REF",
                "name": "Referral Number",
                "purpose": "To specify identifying information",
                "requirement": "O",
                "maxUse": "5",
                "sequence": "4700",
                "notes": [
                    "Required when this service line involved a referral number that is different than the number reported at the claim level (Loop-ID 2300).\nIf not required by this implementation guide, do not send.",
                    "When it is necessary to report one or more non-destination payer Referral Numbers, the composite data element in REF04 is used to identify the payer which assigned this referral number."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "AMT",
                "name": "Sales Tax Amount",
                "purpose": "To indicate the total monetary amount",
                "requirement": "O",
                "maxUse": "1",
                "sequence": "4750",
                "notes": [
                    "Required when sales tax applies to the service line and the submitter is required to report that information to the receiver. If not required by this implementation guide, do not send.",
                    "When reporting the Sales Tax Amount (AMT02), the amount reported in the Line Item Charge Amount (SV102) for this service line must include the amount reported in the Sales Tax Amount."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "AMT",
                "name": "Postage Claimed Amount",
                "purpose": "To indicate the total monetary amount",
                "requirement": "O",
                "maxUse": "1",
                "sequence": "4750",
                "notes": [
                    "Required when service line charge (SV102) includes postage amount claimed in this service line. If not required by this implementation guide, do not send.",
                    "When reporting the Postage Claimed Amount (AMT02), the amount reported in the Line Item Charge Amount (SV102) for this service line must include the amount reported in the Postage Claimed Amount."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "K3",
                "name": "File Information",
                "purpose": "To transmit a fixed-format record or matrix contents",
                "requirement": "O",
                "maxUse": "10",
                "sequence": "4800",
                "notes": [
                    "Required when ALL of the following conditions are met:\n-  A regulatory agency concludes it must use the K3 to meet an emergency\n legislative requirement;\n-  The administering regulatory agency or other state organization has\n completed each one of the following steps:\n  contacted the X12N workgroup, \n  requested a review of the K3 data requirement to ensure there is not\n   an existing method within the implementation guide to meet this\n   requirement\n-  X12N determines that there is no method to meet the requirement.\nIf not required by this implementation guide, do not send.",
                    "At the time of publication of this implementation, K3 segments have no specific use. The K3 segment is expected to be used only when necessary to meet the unexpected data requirement of a legislative authority. Before this segment can be used : \n- The X12N Health Care Claim workgroup must conclude there is no other available option in the implementation guide to meet the emergency legislative requirement.\n- The requestor must submit a proposal for approval accompanied by the relevant business documentation to the X12N Health Care Claim workgroup chairs and receive approval for the request.\nUpon review of the request, X12N will issue an approval or denial decision to the requesting entity. Approved usage(s) of the K3 segment will be reviewed by the X12N Health Care Claim workgroup to develop a permanent change to include the business case in future transaction implementations.",
                    "Only when all of the requirements above have been met, may the regulatory agency require the temporary use of the K3 segment.",
                    "X12N will submit the necessary data maintenance and refer the request to the appropriate data content committee(s)."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "NTE",
                "name": "Line Note",
                "purpose": "To transmit information in a free-form format, if necessary, for comment or special instruction",
                "requirement": "O",
                "maxUse": "1",
                "sequence": "4850",
                "notes": [
                    "Required when in the judgment of the provider, the information is needed to substantiate the medical treatment and is not supported elsewhere within the claim data set.\nIf not required by this implementation guide, do not send.",
                    "Use SV101-7 to describe non-specific procedure codes. Do not use this NTE Segment to describe a non-specific procedure code. If an NDC code is reported in Loop 2410, do not use this segment for a description of the procedure code. The NDC in loop 2410 will provide the description."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "NTE",
                "name": "Third Party Organization Notes",
                "purpose": "To transmit information in a free-form format, if necessary, for comment or special instruction",
                "requirement": "O",
                "maxUse": "1",
                "sequence": "4850",
                "notes": [
                    "Required when the TPO/repricer needs to forward additional information to the payer. This segment is not completed by providers. If not required by this implementation guide, do not send."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "PS1",
                "name": "Purchased Service Information",
                "purpose": "To specify the information about services that are purchased",
                "requirement": "O",
                "maxUse": "1",
                "sequence": "4880",
                "notes": [
                    "Required on non-vision service lines when adjudication is known to be impacted by the charge amount for services purchased from another source.\nOR\nRequired on vision service lines when adjudication is known to be impacted by the acquisition cost of lenses.\nIf not required by this implementation guide, do not send."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "HCP",
                "name": "Line Pricing/Repricing Information",
                "purpose": "To specify pricing or repricing information about a health care claim or line item",
                "requirement": "O",
                "maxUse": "1",
                "sequence": "4920",
                "notes": [
                    "This information is specific to the destination payer reported in Loop ID-2010BB.",
                    "For capitated encounters, pricing or repricing information usually is not applicable and is provided to qualify other information within the claim.",
                    "Required when this information is deemed necessary by the repricer. The segment is not completed by providers. The information is completed by repricers only. If not required by this implementation guide, do not send."
                ]
            },
            {
                "kind": "loop",
                "loopId": "2410",
                "level": null,
                "requirement": "O",
                "repeat": "1",
                "sequence": "4930"
            },
            {
                "kind": "segment",
                "segmentId": "LIN",
                "name": "Drug Identification",
                "purpose": "To specify basic item identification data",
                "requirement": "M",
                "maxUse": "1",
                "sequence": "4930",
                "notes": [
                    "Required when government regulation mandates that prescribed drugs and biologics are reported with NDC numbers.\nOR\nRequired when the provider or submitter chooses to report NDC numbers to enhance the claim reporting or adjudication processes.\nOR\nRequired when an HHS approved pilot project specifies reporting of Universal Product Number (UPN) by parties registered in the pilot and their trading partners.\nOR\nRequired when government regulation mandates that medical and surgical supplies are reported with UPN's.\n\nIf not required by this implementation guide, do not send.",
                    "Drugs and biologics reported in this segment are a further specification of service(s) described in the SV1 segment of this Service Line Loop ID-2400."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "CTP",
                "name": "Drug Quantity",
                "purpose": "To specify pricing information",
                "requirement": "M",
                "maxUse": "1",
                "sequence": "4940"
            },
            {
                "kind": "segment",
                "segmentId": "REF",
                "name": "Prescription or Compound Drug Association Number",
                "purpose": "To specify identifying information",
                "requirement": "O",
                "maxUse": "1",
                "sequence": "4950",
                "notes": [
                    "Required when dispensing of the drug has been done with an assigned prescription number.\nOR\nRequired when the provided medication involves the compounding of two or more drugs being reported and there is no prescription number.\nIf not required by this implementation guide, do not send.",
                    "In cases where a compound drug is being billed, the components of the compound will all have the same prescription number. Payers receiving the claim can relate all the components by matching the prescription number.",
                    "For cases where the drug is provided without a prescription (for example, from a physician's office), the value provided in this segment is a \"link sequence number\". The link sequence number is a provider assigned number that is unique to this claim. Its purpose is to enable the receiver to piece together the components of the compound."
                ]
            },
            {
                "kind": "loop",
                "loopId": "2420A",
                "level": null,
                "requirement": "O",
                "repeat": "1",
                "sequence": "5000"
            },
            {
                "kind": "segment",
                "segmentId": "NM1",
                "name": "Rendering Provider Name",
                "purpose": "To supply the full name of an individual or organizational entity",
                "requirement": "M",
                "maxUse": "1",
                "sequence": "5000",
                "notes": [
                    "Used for all types of rendering providers including laboratories. The Rendering Provider is the person or company (laboratory or other facility) who rendered the care. In the case where a substitute provider (locum tenens) was used, enter that provider's information here.",
                    "Required when the Rendering Provider NM1 information is different than that carried in the Loop ID-2310B Rendering Provider.\nOR\nRequired  when Loop ID-2310B Rendering Provider is not used AND this particular line item has different Rendering Provider information than that which is carried in Loop ID-2010AA Billing Provider.\nIf not required by this implementation guide, do not send.;"
                ]
            },
            {
                "kind": "segment",
                "segmentId": "PRV",
                "name": "Rendering Provider Specialty Information",
                "purpose": "To specify the identifying characteristics of a provider",
                "requirement": "O",
                "maxUse": "1",
                "sequence": "5050",
                "notes": [
                    "Required when adjudication is known to be impacted by the provider taxonomy code. If not required by this implementation guide, do not send."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "REF",
                "name": "Rendering Provider Secondary Identification",
                "purpose": "To specify identifying information",
                "requirement": "O",
                "maxUse": "20",
                "sequence": "5250",
                "notes": [
                    "Required prior to the mandated HIPAA National Provider Identifier (NPI) implementation date when an identification number other than the NPI is necessary for the receiver to identify the provider.\nOR\nRequired on or after the mandated NPI Implementation Date when NM109 in this loop is not used and an identification number other than the NPI is necessary for the receiver to identify the provider.\nIf not required by this implementation guide, do not send.",
                    "When it is necessary to report one or more non-destination payer Secondary Identifiers, the composite data element in REF04 is used to identify the payer who assigned this identifier."
                ]
            },
            {
                "kind": "loop",
                "loopId": "2420B",
                "level": null,
                "requirement": "O",
                "repeat": "1",
                "sequence": "5000"
            },
            {
                "kind": "segment",
                "segmentId": "NM1",
                "name": "Purchased Service Provider Name",
                "purpose": "To supply the full name of an individual or organizational entity",
                "requirement": "M",
                "maxUse": "1",
                "sequence": "5000",
                "notes": [
                    "Required when the service reported in this line item is a purchased service. If not required by this implementation guide, do not send.",
                    "Purchased services are situations where, for example, a physician purchases a diagnostic exam from an outside entity. Purchased services do not include substitute (locum tenens) provider situations."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "REF",
                "name": "Purchased Service Provider Secondary Identification",
                "purpose": "To specify identifying information",
                "requirement": "O",
                "maxUse": "20",
                "sequence": "5250",
                "notes": [
                    "Required prior to the mandated HIPAA National Provider Identifier (NPI) implementation date when an identification number other than the NPI is necessary for the receiver to identify the provider.\nOR\nRequired on or after the mandated NPI Implementation Date when NM109 in this loop is not used and an identification number other than the NPI is necessary for the receiver to identify the provider.\nIf not required by this implementation guide, do not send.",
                    "When it is necessary to report one or more non-destination payer Secondary Identifiers, the composite data element in REF04 is used to identify the payer who assigned this identifier."
                ]
            },
            {
                "kind": "loop",
                "loopId": "2420C",
                "level": null,
                "requirement": "O",
                "repeat": "1",
                "sequence": "5000"
            },
            {
                "kind": "segment",
                "segmentId": "NM1",
                "name": "Service Facility Location Name",
                "purpose": "To supply the full name of an individual or organizational entity",
                "requirement": "M",
                "maxUse": "1",
                "sequence": "5000",
                "notes": [
                    "When an organization health care provider's NPI is provided to identify the Service Location, the organization health care provider must be external to the entity identified as the Billing Provider (for example, reference lab). It is not permissible to report an organization health care provider NPI as the Service Location if the entity being identified is a component (for example, subpart) of the Billing Provider. In that case, the subpart must be the Billing Provider.",
                    "Required when the location of health care service for this service line is different than that carried in Loop ID-2010AA Billing Provider or Loop ID-2310C Service Facility Location. If not required by this implementation guide, do not send.",
                    "The purpose of this loop is to identify specifically where the service was rendered. When reporting ambulance services, do not use this loop. Use the pick-up (2420G) and drop-off location (2420H) loops elsewhere in this transaction.;"
                ]
            },
            {
                "kind": "segment",
                "segmentId": "N3",
                "name": "Service Facility Location Address",
                "purpose": "To specify the location of the named party",
                "requirement": "M",
                "maxUse": "1",
                "sequence": "5140",
                "notes": [
                    "If service facility location is in an area where there are no street addresses, enter a description of where the service was rendered (for example, \"crossroad of State Road 34 and 45\" or \"Exit near Mile marker 265 on Interstate 80\".)"
                ]
            },
            {
                "kind": "segment",
                "segmentId": "N4",
                "name": "Service Facility Location City, State, ZIP Code",
                "purpose": "To specify the geographic place of the named party",
                "requirement": "M",
                "maxUse": "1",
                "sequence": "5200"
            },
            {
                "kind": "segment",
                "segmentId": "REF",
                "name": "Service Facility Location Secondary Identification",
                "purpose": "To specify identifying information",
                "requirement": "O",
                "maxUse": "3",
                "sequence": "5250",
                "notes": [
                    "When it is necessary to report one or more non-destination payer Secondary Identifiers, the composite data element in REF04 is used to identify the payer who assigned this identifier.",
                    "Required prior to the mandated HIPAA National Provider Identifier (NPI) implementation date when an identification number other than the NPI is necessary for the receiver to identify the provider.\nOR\nRequired on or after the mandated NPI implementation date when the entity is not a Health Care provider (a.k.a. an atypical provider), and an identifier is necessary for the claims processor to identify the entity.\nIf not required by this implementation guide, do not send."
                ]
            },
            {
                "kind": "loop",
                "loopId": "2420D",
                "level": null,
                "requirement": "O",
                "repeat": "1",
                "sequence": "5000"
            },
            {
                "kind": "segment",
                "segmentId": "NM1",
                "name": "Supervising Provider Name",
                "purpose": "To supply the full name of an individual or organizational entity",
                "requirement": "M",
                "maxUse": "1",
                "sequence": "5000",
                "notes": [
                    "Required when the rendering provider is supervised by a physician and the supervising physician is different than that listed at the claim level for this service line. If not required by this implementation guide, do not send."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "REF",
                "name": "Supervising Provider Secondary Identification",
                "purpose": "To specify identifying information",
                "requirement": "O",
                "maxUse": "20",
                "sequence": "5250",
                "notes": [
                    "Required prior to the mandated HIPAA National Provider Identifier (NPI) implementation date when an identification number other than the NPI is necessary for the receiver to identify the provider.\nOR\nRequired on or after the mandated NPI Implementation Date when NM109 in this loop is not used and an identification number other than the NPI is necessary for the receiver to identify the provider.\nIf not required by this implementation guide, do not send.",
                    "When it is necessary to report one or more non-destination payer Secondary Identifiers, the composite data element in REF04 is used to identify the payer who assigned this identifier."
                ]
            },
            {
                "kind": "loop",
                "loopId": "2420E",
                "level": null,
                "requirement": "O",
                "repeat": "1",
                "sequence": "5000"
            },
            {
                "kind": "segment",
                "segmentId": "NM1",
                "name": "Ordering Provider Name",
                "purpose": "To supply the full name of an individual or organizational entity",
                "requirement": "M",
                "maxUse": "1",
                "sequence": "5000",
                "notes": [
                    "Required when the service or supply was ordered by a provider who is different than the rendering provider for this service line.\nIf not required by this implementation guide, do not send."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "N3",
                "name": "Ordering Provider Address",
                "purpose": "To specify the location of the named party",
                "requirement": "O",
                "maxUse": "1",
                "sequence": "5140",
                "notes": [
                    "Required when a Durable Medical Equipment Regional Carrier Certificate of Medical Necessity (DMERC CMN) or DMERC Information Form (DIF), or Oxygen Therapy Certification is included on this service line. If not required by this implementation guide, do not send."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "N4",
                "name": "Ordering Provider City, State, ZIP Code",
                "purpose": "To specify the geographic place of the named party",
                "requirement": "O",
                "maxUse": "1",
                "sequence": "5200",
                "notes": [
                    "Required when a Durable Medical Equipment Regional Carrier Certificate of Medical Necessity (DMERC CMN) or DMERC Information Form (DIF), or Oxygen Therapy Certification is included on this service line. If not required by this implementation guide, do not send."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "REF",
                "name": "Ordering Provider Secondary Identification",
                "purpose": "To specify identifying information",
                "requirement": "O",
                "maxUse": "20",
                "sequence": "5250",
                "notes": [
                    "Required prior to the mandated HIPAA National Provider Identifier (NPI) implementation date when an identification number other than the NPI is necessary for the receiver to identify the provider.\nOR\nRequired on or after the mandated NPI Implementation Date when NM109 in this loop is not used and an identification number other than the NPI is necessary for the receiver to identify the provider.\nIf not required by this implementation guide, do not send.",
                    "When it is necessary to report one or more non-destination payer Secondary Identifiers, the composite data element in REF04 is used to identify the payer who assigned this identifier."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "PER",
                "name": "Ordering Provider Contact Information",
                "purpose": "To identify a person or office to whom administrative communications should be directed",
                "requirement": "O",
                "maxUse": "1",
                "sequence": "5300",
                "notes": [
                    "Required when a Durable Medical Equipment Regional Carrier Certificate of Medical Necessity (DMERC CMN) or DMERC Information Form (DIF), or Oxygen Therapy Certification is included on this service line. If not required by this implementation guide, do not send.",
                    "When the communication number represents a telephone number in the United States and other countries using the North American Dialing Plan (for voice, data, fax, etc.), the communication number must always include the area code and phone number using the format AAABBBCCCC where AAA is the area code, BBB is the telephone number prefix, and CCCC is the telephone number. Therefore, the following telephone number (555) 555-1234 would be represented as 5555551234. Do not submit long distance access numbers, such as \"1\", in the telephone number. Telephone extensions, when applicable, must be submitted in the next element immediately following the telephone number. When submitting telephone extensions, only submit the numeric extension. Do not include data that indicates an extension, such as \"ext\" or \"x-\"."
                ]
            },
            {
                "kind": "loop",
                "loopId": "2420F",
                "level": null,
                "requirement": "O",
                "repeat": "2",
                "sequence": "5000"
            },
            {
                "kind": "segment",
                "segmentId": "NM1",
                "name": "Referring Provider Name",
                "purpose": "To supply the full name of an individual or organizational entity",
                "requirement": "M",
                "maxUse": "1",
                "sequence": "5000",
                "notes": [
                    "When reporting the provider who ordered services such as diagnostic and lab, use Loop ID-2310A at the claim level. For ordered services such as Durable Medical Equipment, use Loop ID-2420E at the line level.",
                    "When there is only one referral on the claim, use code \"DN - Referring Provider\". When more than one referral exists and there is a requirement to report the additional referral, use code DN in the first iteration of this loop to indicate the referral received by the rendering provider on this claim. Use code \"P3 - Primary Care Provider\" in the second iteration of the loop to indicate the initial referral from the primary care provider or whatever provider wrote the initial referral for this patient's episode of care being billed/reported in this transaction.",
                    "Required when this service line involves a referral and the referring provider differs from that reported at the claim level (loop 2310A). If not required by this implementation guide, may be provided at the sender's discretion, but cannot be required by the receiver."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "REF",
                "name": "Referring Provider Secondary Identification",
                "purpose": "To specify identifying information",
                "requirement": "O",
                "maxUse": "20",
                "sequence": "5250",
                "notes": [
                    "Required prior to the mandated HIPAA National Provider Identifier (NPI) implementation date when an identification number other than the NPI is necessary for the receiver to identify the provider.\nOR\nRequired on or after the mandated NPI Implementation Date when NM109 in this loop is not used and an identification number other than the NPI is necessary for the receiver to identify the provider.\nIf not required by this implementation guide, do not send.",
                    "When it is necessary to report one or more non-destination payer Secondary Identifiers, the composite data element in REF04 is used to identify the payer who assigned this identifier."
                ]
            },
            {
                "kind": "loop",
                "loopId": "2420G",
                "level": null,
                "requirement": "O",
                "repeat": "1",
                "sequence": "5000"
            },
            {
                "kind": "segment",
                "segmentId": "NM1",
                "name": "Ambulance Pick-up Location",
                "purpose": "To supply the full name of an individual or organizational entity",
                "requirement": "M",
                "maxUse": "1",
                "sequence": "5000",
                "notes": [
                    "Required when the ambulance pick-up location for this service line is different than the ambulance pick-up location provided in Loop ID-2310E. If not required by this implementation guide, do not send.;"
                ]
            },
            {
                "kind": "segment",
                "segmentId": "N3",
                "name": "Ambulance Pick-up Location Address",
                "purpose": "To specify the location of the named party",
                "requirement": "M",
                "maxUse": "1",
                "sequence": "5140",
                "notes": [
                    "If the ambulance pickup location is in an area where there are no street addresses, enter a description of where the service was rendered (for example, \"crossroad of State Road 34 and 45\" or \"Exit near Mile marker 265 on Interstate 80\".)"
                ]
            },
            {
                "kind": "segment",
                "segmentId": "N4",
                "name": "Ambulance Pick-up Location City, State, ZIP Code",
                "purpose": "To specify the geographic place of the named party",
                "requirement": "M",
                "maxUse": "1",
                "sequence": "5200"
            },
            {
                "kind": "loop",
                "loopId": "2420H",
                "level": null,
                "requirement": "O",
                "repeat": "1",
                "sequence": "5000"
            },
            {
                "kind": "segment",
                "segmentId": "NM1",
                "name": "Ambulance Drop-off Location",
                "purpose": "To supply the full name of an individual or organizational entity",
                "requirement": "M",
                "maxUse": "1",
                "sequence": "5000",
                "notes": [
                    "Required when the ambulance drop-off location for this service line is different than the ambulance drop-off location provided in Loop ID-2310F. If not required by this implementation guide, do not send."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "N3",
                "name": "Ambulance Drop-off Location Address",
                "purpose": "To specify the location of the named party",
                "requirement": "M",
                "maxUse": "1",
                "sequence": "5140",
                "notes": [
                    "If the ambulance drop-off location is in an area where there are no street addresses, enter a description of where the service was rendered (for example, \"crossroad of State Road 34 and 45\" or \"Exit near Mile marker 265 on Interstate 80\".)"
                ]
            },
            {
                "kind": "segment",
                "segmentId": "N4",
                "name": "Ambulance Drop-off Location City, State, ZIP Code",
                "purpose": "To specify the geographic place of the named party",
                "requirement": "M",
                "maxUse": "1",
                "sequence": "5200"
            },
            {
                "kind": "loop",
                "loopId": "2430",
                "level": null,
                "requirement": "O",
                "repeat": "15",
                "sequence": "5400"
            },
            {
                "kind": "segment",
                "segmentId": "SVD",
                "name": "Line Adjudication Information",
                "purpose": "To convey service line adjudication information for coordination of benefits between the initial payers of a health care claim and all subsequent payers",
                "requirement": "M",
                "maxUse": "1",
                "sequence": "5400",
                "notes": [
                    "Required when the claim has been previously adjudicated by payer identified in Loop ID-2330B and this service line has payments and/or adjustments applied to it. If not required by this implementation guide, do not send.",
                    "To show unbundled lines: If, in the original claim, line 3 is unbundled into (for example) 2 additional lines, then the SVD for line 3 is used 3 times: once for the original adjustment to line 3 and then two more  times for the additional unbundled lines."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "CAS",
                "name": "Line Adjustment",
                "purpose": "To supply adjustment reason codes and amounts as needed for an entire claim or for a particular service within the claim being paid",
                "requirement": "O",
                "maxUse": "5",
                "sequence": "5450",
                "notes": [
                    "Required when the payer identified in Loop 2330B made line level adjustments which caused the amount paid to differ from the amount originally charged. If not required by this implementation guide, do not send.",
                    "A single CAS segment contains six repetitions of the \"adjustment trio\" composed of adjustment reason code, adjustment amount, and adjustment quantity. These six adjustment trios are used to report up to six adjustments related to a particular Claim Adjustment Group Code (CAS01). The first non-zero adjustment is reported in the first adjustment trio (CAS02-CAS04). If there is a second non-zero adjustment, it is reported in the second adjustment trio (CAS05-CAS07), and so on through the sixth adjustment trio (CAS17-CAS19)."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "DTP",
                "name": "Line Check or Remittance Date",
                "purpose": "To specify any or all of a date, a time, or a time period",
                "requirement": "M",
                "maxUse": "1",
                "sequence": "5500"
            },
            {
                "kind": "segment",
                "segmentId": "AMT",
                "name": "Remaining Patient Liability",
                "purpose": "To indicate the total monetary amount",
                "requirement": "O",
                "maxUse": "1",
                "sequence": "5505",
                "notes": [
                    "In the judgment of the provider, this is the remaining amount to be paid after adjudication by the Other Payer referenced in SVD01 of this iteration of Loop ID-2430.",
                    "This segment is only used in provider submitted claims. It is not used in Payer-to-Payer Coordination of Benefits (COB).",
                    "Required when the Other Payer referenced in SVD01 of this iteration of Loop ID-2430 has adjudicated this claim, provided line level information, and the provider has the ability to report line item information. If not required by this implementation guide, do not send.",
                    "This segment is not used if the claim level (Loop ID-2320) Remaining Patient Liability AMT segment is used for this Other Payer."
                ]
            },
            {
                "kind": "loop",
                "loopId": "2440",
                "level": null,
                "requirement": "O",
                "repeat": ">1",
                "sequence": "5510"
            },
            {
                "kind": "segment",
                "segmentId": "LQ",
                "name": "Form Identification Code",
                "purpose": "To identify standard industry codes",
                "requirement": "M",
                "maxUse": "1",
                "sequence": "5510",
                "notes": [
                    "Required when adjudication is known to be impacted by one of the types of supporting documentation (standardized paper forms) listed in LQ01. If not required by this implementation guide, do not send.",
                    "Loop ID-2440 is designed to allow providers to attach standardized supplemental information to the claim when required to do so by the payer. The LQ segment contains information to identify the form (LQ01) and the specific form number (LQ02). In the example given below, LQ01=UT which identifies the form as a Medicare DMERC CMN form. LQ02=01.02 identifies which DMERC CMN form is being used.",
                    "An example application of this Form Identification Code Loop is for Medicare DMERC claims for which the DME provider is required to obtain a Certificate of Medical Necessity (DMERC CMN) or DMERC Information Form (DIF), or Oxygen Therapy Certification from the referring physician. Another example is payer documentation requirements for Home Health services."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "FRM",
                "name": "Supporting Documentation",
                "purpose": "To specify information in response to a codified questionnaire document",
                "requirement": "M",
                "maxUse": "99",
                "sequence": "5520",
                "notes": [
                    "The LQ segment is used to identify the general (LQ01) and specific type (LQ02) for the form being reported in Loop ID-2440. The FRM segment is used to answer specific questions on the form identified in the LQ segment. FRM01 is used to indicate the question being answered. Answers can take one of 4 forms: FRM02 for Yes/No questions, FRM03 for text/uncodified answers, FRM04 for answers which use dates, and FRM05 for answers which are percents. For each FRM01 (question) use a remaining FRM element, choosing the element which has the most appropriate format. One FRM segment is used for each question/answer pair.\n\nThe example below shows how the FRM can be used to answer all the pertinent questions on DMERC form 0802 (LQ*UT*08.02~)."
                ]
            },
            {
                "kind": "segment",
                "segmentId": "SE",
                "name": "Transaction Set Trailer",
                "purpose": "To indicate the end of the transaction set and provide the count of the transmitted segments (including the beginning (ST) and ending (SE) segments)",
                "requirement": "M",
                "maxUse": "1",
                "sequence": "5550"
            }
        ],
        "summary": []
    }
};
// Export for use in browser and Node
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { TRANSACTION_SET_REFERENCE };
}
