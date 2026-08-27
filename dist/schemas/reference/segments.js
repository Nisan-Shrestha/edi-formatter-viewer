"use strict";
const SEGMENT_REFERENCE = {
    "AMT": {
        "name": "Monetary Amount Information",
        "purpose": "To indicate the total monetary amount",
        "elements": [
            {
                "position": "01",
                "elementId": "522",
                "name": "Amount Qualifier Code",
                "requirement": "M",
                "repeat": 1
            },
            {
                "position": "02",
                "elementId": "782",
                "name": "Monetary Amount",
                "requirement": "M",
                "repeat": 1
            },
            {
                "position": "03",
                "elementId": "478",
                "name": "Credit/Debit Flag Code",
                "requirement": "O",
                "repeat": 1
            }
        ]
    },
    "BHT": {
        "name": "Beginning of Hierarchical Transaction",
        "purpose": "To define the business hierarchical structure of the transaction set and identify the business application purpose and reference data, i.e., number, date, and time",
        "elements": [
            {
                "position": "01",
                "elementId": "1005",
                "name": "Hierarchical Structure Code",
                "requirement": "M",
                "repeat": 1
            },
            {
                "position": "02",
                "elementId": "353",
                "name": "Transaction Set Purpose Code",
                "requirement": "M",
                "repeat": 1
            },
            {
                "position": "03",
                "elementId": "127",
                "name": "Reference Identification",
                "requirement": "O",
                "repeat": 1,
                "notes": [
                    "BHT03 is the number assigned by the originator to identify the transaction within the originator's business application system."
                ]
            },
            {
                "position": "04",
                "elementId": "373",
                "name": "Date",
                "requirement": "O",
                "repeat": 1,
                "notes": [
                    "BHT04 is the date the transaction was created within the business application system."
                ]
            },
            {
                "position": "05",
                "elementId": "337",
                "name": "Time",
                "requirement": "O",
                "repeat": 1,
                "notes": [
                    "BHT05 is the time the transaction was created within the business application system."
                ]
            },
            {
                "position": "06",
                "elementId": "640",
                "name": "Transaction Type Code",
                "requirement": "O",
                "repeat": 1
            }
        ]
    },
    "BPR": {
        "name": "Beginning Segment for Payment Order/Remittance Advice",
        "purpose": "To indicate the beginning of a Payment Order/Remittance Advice Transaction Set and total payment amount, or to enable related transfer of funds and/or information from payer to payee to occur",
        "elements": [
            {
                "position": "01",
                "elementId": "305",
                "name": "Transaction Handling Code",
                "requirement": "M",
                "repeat": 1
            },
            {
                "position": "02",
                "elementId": "782",
                "name": "Monetary Amount",
                "requirement": "M",
                "repeat": 1,
                "notes": [
                    "BPR02 specifies the payment amount."
                ]
            },
            {
                "position": "03",
                "elementId": "478",
                "name": "Credit/Debit Flag Code",
                "requirement": "M",
                "repeat": 1
            },
            {
                "position": "04",
                "elementId": "591",
                "name": "Payment Method Code",
                "requirement": "M",
                "repeat": 1
            },
            {
                "position": "05",
                "elementId": "812",
                "name": "Payment Format Code",
                "requirement": "O",
                "repeat": 1
            },
            {
                "position": "06",
                "elementId": "506",
                "name": "(DFI) ID Number Qualifier",
                "requirement": "C",
                "repeat": 1,
                "notes": [
                    "P0607",
                    "When using this transaction set to initiate a payment, all or some of BPR06 through BPR16 may be required, depending on the conventions of the specific financial channel being used.",
                    "BPR06 and BPR07 relate to the originating depository financial institution (ODFI)."
                ]
            },
            {
                "position": "07",
                "elementId": "507",
                "name": "(DFI) Identification Number",
                "requirement": "C",
                "repeat": 1
            },
            {
                "position": "08",
                "elementId": "569",
                "name": "Account Number Qualifier",
                "requirement": "O",
                "repeat": 1,
                "notes": [
                    "C0809",
                    "BPR08 is a code identifying the type of bank account or other financial asset. "
                ]
            },
            {
                "position": "09",
                "elementId": "508",
                "name": "Account Number",
                "requirement": "C",
                "repeat": 1,
                "notes": [
                    "BPR09 is the account of the company originating the payment. This account may be debited or credited depending on the type of payment order."
                ]
            },
            {
                "position": "10",
                "elementId": "509",
                "name": "Originating Company Identifier",
                "requirement": "O",
                "repeat": 1,
                "notes": [
                    "BPR10 shall be mutually established between the originating depository financial institution (ODFI) and the company originating the payment."
                ]
            },
            {
                "position": "11",
                "elementId": "510",
                "name": "Originating Company Supplemental Code",
                "requirement": "O",
                "repeat": 1
            },
            {
                "position": "12",
                "elementId": "506",
                "name": "(DFI) ID Number Qualifier",
                "requirement": "C",
                "repeat": 1,
                "notes": [
                    "P1213",
                    "BPR12 and BPR13 relate to the receiving depository financial institution (RDFI)."
                ]
            },
            {
                "position": "13",
                "elementId": "507",
                "name": "(DFI) Identification Number",
                "requirement": "C",
                "repeat": 1
            },
            {
                "position": "14",
                "elementId": "569",
                "name": "Account Number Qualifier",
                "requirement": "O",
                "repeat": 1,
                "notes": [
                    "C1415",
                    "BPR14 is a code identifying the type of bank account or other financial asset."
                ]
            },
            {
                "position": "15",
                "elementId": "508",
                "name": "Account Number",
                "requirement": "C",
                "repeat": 1,
                "notes": [
                    "BPR15 is the account number of the receiving company to be debited or credited with the payment order. "
                ]
            },
            {
                "position": "16",
                "elementId": "373",
                "name": "Date",
                "requirement": "O",
                "repeat": 1,
                "notes": [
                    "BPR16 is the date the originating company intends for the transaction to be settled (i.e., Payment Effective Date)."
                ]
            },
            {
                "position": "17",
                "elementId": "1048",
                "name": "Business Function Code",
                "requirement": "O",
                "repeat": 1,
                "notes": [
                    "BPR17 is a code identifying the business reason for this payment."
                ]
            },
            {
                "position": "18",
                "elementId": "506",
                "name": "(DFI) ID Number Qualifier",
                "requirement": "C",
                "repeat": 1,
                "notes": [
                    "P1819",
                    "BPR18, BPR19, BPR20 and BPR21, if used, identify a third bank identification number and account to be used for return items only."
                ]
            },
            {
                "position": "19",
                "elementId": "507",
                "name": "(DFI) Identification Number",
                "requirement": "C",
                "repeat": 1
            },
            {
                "position": "20",
                "elementId": "569",
                "name": "Account Number Qualifier",
                "requirement": "O",
                "repeat": 1,
                "notes": [
                    "C2021",
                    "BPR20 is a code identifying the type of bank account or other financial asset."
                ]
            },
            {
                "position": "21",
                "elementId": "508",
                "name": "Account Number",
                "requirement": "C",
                "repeat": 1
            }
        ]
    },
    "CAS": {
        "name": "Claims Adjustment",
        "purpose": "To supply adjustment reason codes and amounts as needed for an entire claim or for a particular service within the claim being paid",
        "elements": [
            {
                "position": "01",
                "elementId": "1033",
                "name": "Claim Adjustment Group Code",
                "requirement": "M",
                "repeat": 1
            },
            {
                "position": "02",
                "elementId": "1034",
                "name": "Claim Adjustment Reason Code",
                "requirement": "M",
                "repeat": 1
            },
            {
                "position": "03",
                "elementId": "782",
                "name": "Monetary Amount",
                "requirement": "M",
                "repeat": 1,
                "notes": [
                    "CAS03 is the amount of adjustment."
                ]
            },
            {
                "position": "04",
                "elementId": "380",
                "name": "Quantity",
                "requirement": "O",
                "repeat": 1,
                "notes": [
                    "CAS04 is the units of service being adjusted."
                ]
            },
            {
                "position": "05",
                "elementId": "1034",
                "name": "Claim Adjustment Reason Code",
                "requirement": "C",
                "repeat": 1,
                "notes": [
                    "L050607"
                ]
            },
            {
                "position": "06",
                "elementId": "782",
                "name": "Monetary Amount",
                "requirement": "C",
                "repeat": 1,
                "notes": [
                    "C0605",
                    "CAS06 is the amount of the adjustment."
                ]
            },
            {
                "position": "07",
                "elementId": "380",
                "name": "Quantity",
                "requirement": "C",
                "repeat": 1,
                "notes": [
                    "C0705",
                    "CAS07 is the units of service being adjusted."
                ]
            },
            {
                "position": "08",
                "elementId": "1034",
                "name": "Claim Adjustment Reason Code",
                "requirement": "C",
                "repeat": 1,
                "notes": [
                    "L080910"
                ]
            },
            {
                "position": "09",
                "elementId": "782",
                "name": "Monetary Amount",
                "requirement": "C",
                "repeat": 1,
                "notes": [
                    "C0908",
                    "CAS09 is the amount of the adjustment."
                ]
            },
            {
                "position": "10",
                "elementId": "380",
                "name": "Quantity",
                "requirement": "C",
                "repeat": 1,
                "notes": [
                    "C1008",
                    "CAS10 is the units of service being adjusted."
                ]
            },
            {
                "position": "11",
                "elementId": "1034",
                "name": "Claim Adjustment Reason Code",
                "requirement": "C",
                "repeat": 1,
                "notes": [
                    "L111213"
                ]
            },
            {
                "position": "12",
                "elementId": "782",
                "name": "Monetary Amount",
                "requirement": "C",
                "repeat": 1,
                "notes": [
                    "C1211",
                    "CAS12 is the amount of the adjustment."
                ]
            },
            {
                "position": "13",
                "elementId": "380",
                "name": "Quantity",
                "requirement": "C",
                "repeat": 1,
                "notes": [
                    "C1311",
                    "CAS13 is the units of service being adjusted."
                ]
            },
            {
                "position": "14",
                "elementId": "1034",
                "name": "Claim Adjustment Reason Code",
                "requirement": "C",
                "repeat": 1,
                "notes": [
                    "L141516"
                ]
            },
            {
                "position": "15",
                "elementId": "782",
                "name": "Monetary Amount",
                "requirement": "C",
                "repeat": 1,
                "notes": [
                    "C1514",
                    "CAS15 is the amount of the adjustment."
                ]
            },
            {
                "position": "16",
                "elementId": "380",
                "name": "Quantity",
                "requirement": "C",
                "repeat": 1,
                "notes": [
                    "C1614",
                    "CAS16 is the units of service being adjusted."
                ]
            },
            {
                "position": "17",
                "elementId": "1034",
                "name": "Claim Adjustment Reason Code",
                "requirement": "C",
                "repeat": 1,
                "notes": [
                    "L171819"
                ]
            },
            {
                "position": "18",
                "elementId": "782",
                "name": "Monetary Amount",
                "requirement": "C",
                "repeat": 1,
                "notes": [
                    "C1817",
                    "CAS18 is the amount of the adjustment."
                ]
            },
            {
                "position": "19",
                "elementId": "380",
                "name": "Quantity",
                "requirement": "C",
                "repeat": 1,
                "notes": [
                    "C1917",
                    "CAS19 is the units of service being adjusted."
                ]
            }
        ]
    },
    "CLM": {
        "name": "Health Claim",
        "purpose": "To specify basic data about the claim",
        "elements": [
            {
                "position": "01",
                "elementId": "1028",
                "name": "Claim Submitter's Identifier",
                "requirement": "M",
                "repeat": 1
            },
            {
                "position": "02",
                "elementId": "782",
                "name": "Monetary Amount",
                "requirement": "O",
                "repeat": 1,
                "notes": [
                    "CLM02 is the total amount of all submitted charges of service segments for this claim."
                ]
            },
            {
                "position": "03",
                "elementId": "1032",
                "name": "Claim Filing Indicator Code",
                "requirement": "O",
                "repeat": 1
            },
            {
                "position": "04",
                "elementId": "1343",
                "name": "Non-Institutional Claim Type Code",
                "requirement": "O",
                "repeat": 1
            },
            {
                "position": "05",
                "compositeId": "C023",
                "name": "Health Care Service Location Information",
                "requirement": "O",
                "repeat": 1,
                "components": [
                    {
                        "position": "01",
                        "elementId": "1331",
                        "name": "Facility Code Value",
                        "requirement": "M",
                        "repeat": 1
                    },
                    {
                        "position": "02",
                        "elementId": "1332",
                        "name": "Facility Code Qualifier",
                        "requirement": "O",
                        "repeat": 1,
                        "notes": [
                            "C023-02 qualifies C023-01 and C023-03."
                        ]
                    },
                    {
                        "position": "03",
                        "elementId": "1325",
                        "name": "Claim Frequency Type Code",
                        "requirement": "O",
                        "repeat": 1
                    }
                ]
            },
            {
                "position": "06",
                "elementId": "1073",
                "name": "Yes/No Condition or Response Code",
                "requirement": "O",
                "repeat": 1,
                "notes": [
                    "CLM06 is provider signature on file indicator. A \"Y\" value indicates the provider signature is on file; an \"N\" value indicates the provider signature is not on file."
                ]
            },
            {
                "position": "07",
                "elementId": "1359",
                "name": "Provider Accept Assignment Code",
                "requirement": "O",
                "repeat": 1
            },
            {
                "position": "08",
                "elementId": "1073",
                "name": "Yes/No Condition or Response Code",
                "requirement": "O",
                "repeat": 1,
                "notes": [
                    "CLM08 is assignment of benefits indicator. A \"Y\" value indicates insured or authorized person authorizes benefits to be assigned to the provider; an \"N\" value indicates benefits have not been assigned to the provider."
                ]
            },
            {
                "position": "09",
                "elementId": "1363",
                "name": "Release of Information Code",
                "requirement": "O",
                "repeat": 1
            },
            {
                "position": "10",
                "elementId": "1351",
                "name": "Patient Signature Source Code",
                "requirement": "O",
                "repeat": 1
            },
            {
                "position": "11",
                "compositeId": "C024",
                "name": "Related Causes Information",
                "requirement": "O",
                "repeat": 1,
                "components": [
                    {
                        "position": "01",
                        "elementId": "1362",
                        "name": "Related-Causes Code",
                        "requirement": "M",
                        "repeat": 1
                    },
                    {
                        "position": "02",
                        "elementId": "1362",
                        "name": "Related-Causes Code",
                        "requirement": "O",
                        "repeat": 1
                    },
                    {
                        "position": "03",
                        "elementId": "1362",
                        "name": "Related-Causes Code",
                        "requirement": "O",
                        "repeat": 1
                    },
                    {
                        "position": "04",
                        "elementId": "156",
                        "name": "State or Province Code",
                        "requirement": "O",
                        "repeat": 1,
                        "notes": [
                            "C024-04 and C024-05 apply only to auto accidents when C024-01, C024-02, or C024-03 is equal to \"AA\"."
                        ]
                    },
                    {
                        "position": "05",
                        "elementId": "26",
                        "name": "Country Code",
                        "requirement": "O",
                        "repeat": 1
                    }
                ]
            },
            {
                "position": "12",
                "elementId": "1366",
                "name": "Special Program Code",
                "requirement": "O",
                "repeat": 1
            },
            {
                "position": "13",
                "elementId": "1073",
                "name": "Yes/No Condition or Response Code",
                "requirement": "O",
                "repeat": 1,
                "notes": [
                    "CLM13 is CHAMPUS nonavailability indicator. A \"Y\" value indicates a statement of non-availability is on file; an \"N\" value indicates statement of nonavailability is not on file or not necessary."
                ]
            },
            {
                "position": "14",
                "elementId": "1338",
                "name": "Level of Service Code",
                "requirement": "O",
                "repeat": 1
            },
            {
                "position": "15",
                "elementId": "1073",
                "name": "Yes/No Condition or Response Code",
                "requirement": "O",
                "repeat": 1,
                "notes": [
                    "CLM15 is charges itemized by service indicator. A \"Y\" value indicates charges are itemized by service; an \"N\" value indicates charges are summarized by service."
                ]
            },
            {
                "position": "16",
                "elementId": "1360",
                "name": "Provider Agreement Code",
                "requirement": "O",
                "repeat": 1
            },
            {
                "position": "17",
                "elementId": "1029",
                "name": "Claim Status Code",
                "requirement": "O",
                "repeat": 1
            },
            {
                "position": "18",
                "elementId": "1073",
                "name": "Yes/No Condition or Response Code",
                "requirement": "O",
                "repeat": 1,
                "notes": [
                    "CLM18 is explanation of benefit (EOB) indicator. A \"Y\" value indicates that a paper EOB is requested; an \"N\" value indicates that no paper EOB is requested."
                ]
            },
            {
                "position": "19",
                "elementId": "1383",
                "name": "Claim Submission Reason Code",
                "requirement": "O",
                "repeat": 1
            },
            {
                "position": "20",
                "elementId": "1514",
                "name": "Delay Reason Code",
                "requirement": "O",
                "repeat": 1
            }
        ]
    },
    "CLP": {
        "name": "Claim Level Data",
        "purpose": "To supply information common to all services of a claim",
        "elements": [
            {
                "position": "01",
                "elementId": "1028",
                "name": "Claim Submitter's Identifier",
                "requirement": "M",
                "repeat": 1
            },
            {
                "position": "02",
                "elementId": "1029",
                "name": "Claim Status Code",
                "requirement": "M",
                "repeat": 1
            },
            {
                "position": "03",
                "elementId": "782",
                "name": "Monetary Amount",
                "requirement": "M",
                "repeat": 1,
                "notes": [
                    "CLP03 is the amount of submitted charges this claim."
                ]
            },
            {
                "position": "04",
                "elementId": "782",
                "name": "Monetary Amount",
                "requirement": "M",
                "repeat": 1,
                "notes": [
                    "CLP04 is the amount paid this claim."
                ]
            },
            {
                "position": "05",
                "elementId": "782",
                "name": "Monetary Amount",
                "requirement": "O",
                "repeat": 1,
                "notes": [
                    "CLP05 is the patient responsibility amount."
                ]
            },
            {
                "position": "06",
                "elementId": "1032",
                "name": "Claim Filing Indicator Code",
                "requirement": "O",
                "repeat": 1
            },
            {
                "position": "07",
                "elementId": "127",
                "name": "Reference Identification",
                "requirement": "O",
                "repeat": 1,
                "notes": [
                    "CLP07 is the payer's internal control number."
                ]
            },
            {
                "position": "08",
                "elementId": "1331",
                "name": "Facility Code Value",
                "requirement": "O",
                "repeat": 1
            },
            {
                "position": "09",
                "elementId": "1325",
                "name": "Claim Frequency Type Code",
                "requirement": "O",
                "repeat": 1
            },
            {
                "position": "10",
                "elementId": "1352",
                "name": "Patient Status Code",
                "requirement": "O",
                "repeat": 1
            },
            {
                "position": "11",
                "elementId": "1354",
                "name": "Diagnosis Related Group (DRG) Code",
                "requirement": "O",
                "repeat": 1
            },
            {
                "position": "12",
                "elementId": "380",
                "name": "Quantity",
                "requirement": "O",
                "repeat": 1,
                "notes": [
                    "CLP12 is the diagnosis-related group (DRG) weight."
                ]
            },
            {
                "position": "13",
                "elementId": "954",
                "name": "Percentage as Decimal",
                "requirement": "O",
                "repeat": 1,
                "notes": [
                    "CLP13 is the discharge fraction."
                ]
            },
            {
                "position": "14",
                "elementId": "1073",
                "name": "Yes/No Condition or Response Code",
                "requirement": "O",
                "repeat": 1,
                "notes": [
                    "CLP14 is the patient authorization to coordinate benefits. A \"Y\" indicates that the authorization exists; an \"N\" indicates that the authorization does not exist."
                ]
            }
        ]
    },
    "CUR": {
        "name": "Currency",
        "purpose": "To specify the currency (dollars, pounds, francs, etc.) used in a transaction",
        "elements": [
            {
                "position": "01",
                "elementId": "98",
                "name": "Entity Identifier Code",
                "requirement": "M",
                "repeat": 1
            },
            {
                "position": "02",
                "elementId": "100",
                "name": "Currency Code",
                "requirement": "M",
                "repeat": 1
            },
            {
                "position": "03",
                "elementId": "280",
                "name": "Exchange Rate",
                "requirement": "O",
                "repeat": 1
            },
            {
                "position": "04",
                "elementId": "98",
                "name": "Entity Identifier Code",
                "requirement": "O",
                "repeat": 1
            },
            {
                "position": "05",
                "elementId": "100",
                "name": "Currency Code",
                "requirement": "O",
                "repeat": 1
            },
            {
                "position": "06",
                "elementId": "669",
                "name": "Currency Market/Exchange Code",
                "requirement": "O",
                "repeat": 1
            },
            {
                "position": "07",
                "elementId": "374",
                "name": "Date/Time Qualifier",
                "requirement": "C",
                "repeat": 1
            },
            {
                "position": "08",
                "elementId": "373",
                "name": "Date",
                "requirement": "O",
                "repeat": 1,
                "notes": [
                    "C0807"
                ]
            },
            {
                "position": "09",
                "elementId": "337",
                "name": "Time",
                "requirement": "O",
                "repeat": 1,
                "notes": [
                    "C0907"
                ]
            },
            {
                "position": "10",
                "elementId": "374",
                "name": "Date/Time Qualifier",
                "requirement": "C",
                "repeat": 1,
                "notes": [
                    "L101112"
                ]
            },
            {
                "position": "11",
                "elementId": "373",
                "name": "Date",
                "requirement": "C",
                "repeat": 1,
                "notes": [
                    "C1110"
                ]
            },
            {
                "position": "12",
                "elementId": "337",
                "name": "Time",
                "requirement": "C",
                "repeat": 1,
                "notes": [
                    "C1210"
                ]
            },
            {
                "position": "13",
                "elementId": "374",
                "name": "Date/Time Qualifier",
                "requirement": "C",
                "repeat": 1,
                "notes": [
                    "L131415"
                ]
            },
            {
                "position": "14",
                "elementId": "373",
                "name": "Date",
                "requirement": "C",
                "repeat": 1,
                "notes": [
                    "C1413"
                ]
            },
            {
                "position": "15",
                "elementId": "337",
                "name": "Time",
                "requirement": "C",
                "repeat": 1,
                "notes": [
                    "C1513"
                ]
            },
            {
                "position": "16",
                "elementId": "374",
                "name": "Date/Time Qualifier",
                "requirement": "C",
                "repeat": 1,
                "notes": [
                    "L161718"
                ]
            },
            {
                "position": "17",
                "elementId": "373",
                "name": "Date",
                "requirement": "C",
                "repeat": 1,
                "notes": [
                    "C1716"
                ]
            },
            {
                "position": "18",
                "elementId": "337",
                "name": "Time",
                "requirement": "C",
                "repeat": 1,
                "notes": [
                    "C1816"
                ]
            },
            {
                "position": "19",
                "elementId": "374",
                "name": "Date/Time Qualifier",
                "requirement": "C",
                "repeat": 1,
                "notes": [
                    "L192021"
                ]
            },
            {
                "position": "20",
                "elementId": "373",
                "name": "Date",
                "requirement": "C",
                "repeat": 1,
                "notes": [
                    "C2019"
                ]
            },
            {
                "position": "21",
                "elementId": "337",
                "name": "Time",
                "requirement": "C",
                "repeat": 1,
                "notes": [
                    "C2119"
                ]
            }
        ]
    },
    "DMG": {
        "name": "Demographic Information",
        "purpose": "To supply demographic information",
        "elements": [
            {
                "position": "01",
                "elementId": "1250",
                "name": "Date Time Period Format Qualifier",
                "requirement": "C",
                "repeat": 1,
                "notes": [
                    "P0102"
                ]
            },
            {
                "position": "02",
                "elementId": "1251",
                "name": "Date Time Period",
                "requirement": "C",
                "repeat": 1,
                "notes": [
                    "DMG02 is the date of birth."
                ]
            },
            {
                "position": "03",
                "elementId": "1068",
                "name": "Gender Code",
                "requirement": "O",
                "repeat": 1
            },
            {
                "position": "04",
                "elementId": "1067",
                "name": "Marital Status Code",
                "requirement": "O",
                "repeat": 1
            },
            {
                "position": "05",
                "compositeId": "C056",
                "name": "Composite Race or Ethnicity Information",
                "requirement": "C",
                "repeat": 10,
                "components": [
                    {
                        "position": "01",
                        "elementId": "1109",
                        "name": "Race or Ethnicity Code",
                        "requirement": "O",
                        "repeat": 1
                    },
                    {
                        "position": "02",
                        "elementId": "1270",
                        "name": "Code List Qualifier Code",
                        "requirement": "C",
                        "repeat": 1,
                        "notes": [
                            "P0203",
                            "C056-02 and C056-03 are used to specify detailed information about race or ethnicity."
                        ]
                    },
                    {
                        "position": "03",
                        "elementId": "1271",
                        "name": "Industry Code",
                        "requirement": "C",
                        "repeat": 1
                    }
                ]
            },
            {
                "position": "06",
                "elementId": "1066",
                "name": "Citizenship Status Code",
                "requirement": "O",
                "repeat": 1
            },
            {
                "position": "07",
                "elementId": "26",
                "name": "Country Code",
                "requirement": "O",
                "repeat": 1,
                "notes": [
                    "DMG07 is the country of citizenship."
                ]
            },
            {
                "position": "08",
                "elementId": "659",
                "name": "Basis of Verification Code",
                "requirement": "O",
                "repeat": 1
            },
            {
                "position": "09",
                "elementId": "380",
                "name": "Quantity",
                "requirement": "O",
                "repeat": 1,
                "notes": [
                    "DMG09 is the age in years."
                ]
            },
            {
                "position": "10",
                "elementId": "1270",
                "name": "Code List Qualifier Code",
                "requirement": "C",
                "repeat": 1,
                "notes": [
                    "P1011"
                ]
            },
            {
                "position": "11",
                "elementId": "1271",
                "name": "Industry Code",
                "requirement": "C",
                "repeat": 1,
                "notes": [
                    "C1105",
                    "DMG11 is used to specify how the information in DMG05, including repeats of C056, was collected."
                ]
            }
        ]
    },
    "DTM": {
        "name": "Date/Time Reference",
        "purpose": "To specify pertinent dates and times",
        "elements": [
            {
                "position": "01",
                "elementId": "374",
                "name": "Date/Time Qualifier",
                "requirement": "M",
                "repeat": 1
            },
            {
                "position": "02",
                "elementId": "373",
                "name": "Date",
                "requirement": "C",
                "repeat": 1,
                "notes": [
                    "R020305"
                ]
            },
            {
                "position": "03",
                "elementId": "337",
                "name": "Time",
                "requirement": "C",
                "repeat": 1
            },
            {
                "position": "04",
                "elementId": "623",
                "name": "Time Code",
                "requirement": "O",
                "repeat": 1,
                "notes": [
                    "C0403"
                ]
            },
            {
                "position": "05",
                "elementId": "1250",
                "name": "Date Time Period Format Qualifier",
                "requirement": "C",
                "repeat": 1,
                "notes": [
                    "P0506"
                ]
            },
            {
                "position": "06",
                "elementId": "1251",
                "name": "Date Time Period",
                "requirement": "C",
                "repeat": 1
            }
        ]
    },
    "GE": {
        "name": "Functional Group Trailer",
        "purpose": "To indicate the end of a functional group and to provide control information",
        "elements": [
            {
                "position": "01",
                "elementId": "97",
                "name": "Number of Transaction Sets Included",
                "requirement": "M",
                "repeat": 1
            },
            {
                "position": "02",
                "elementId": "28",
                "name": "Group Control Number",
                "requirement": "M",
                "repeat": 1,
                "notes": [
                    "The data interchange control number GE02 in this trailer must be identical to the same data element in the associated functional group header, GS06."
                ]
            }
        ]
    },
    "GS": {
        "name": "Functional Group Header",
        "purpose": "To indicate the beginning of a functional group and to provide control information",
        "elements": [
            {
                "position": "01",
                "elementId": "479",
                "name": "Functional Identifier Code",
                "requirement": "M",
                "repeat": 1
            },
            {
                "position": "02",
                "elementId": "142",
                "name": "Application Sender's Code",
                "requirement": "M",
                "repeat": 1
            },
            {
                "position": "03",
                "elementId": "124",
                "name": "Application Receiver's Code",
                "requirement": "M",
                "repeat": 1
            },
            {
                "position": "04",
                "elementId": "373",
                "name": "Date",
                "requirement": "M",
                "repeat": 1,
                "notes": [
                    "GS04 is the group date."
                ]
            },
            {
                "position": "05",
                "elementId": "337",
                "name": "Time",
                "requirement": "M",
                "repeat": 1,
                "notes": [
                    "GS05 is the group time."
                ]
            },
            {
                "position": "06",
                "elementId": "28",
                "name": "Group Control Number",
                "requirement": "M",
                "repeat": 1,
                "notes": [
                    "The data interchange control number GS06 in this header must be identical to the same data element in the associated functional group trailer, GE02."
                ]
            },
            {
                "position": "07",
                "elementId": "455",
                "name": "Responsible Agency Code",
                "requirement": "M",
                "repeat": 1
            },
            {
                "position": "08",
                "elementId": "480",
                "name": "Version / Release / Industry Identifier Code",
                "requirement": "M",
                "repeat": 1
            }
        ]
    },
    "HI": {
        "name": "Health Care Information Codes",
        "purpose": "To supply information related to the delivery of health care",
        "elements": [
            {
                "position": "01",
                "compositeId": "C022",
                "name": "Health Care Code Information",
                "requirement": "M",
                "repeat": 1,
                "components": [
                    {
                        "position": "01",
                        "elementId": "1270",
                        "name": "Code List Qualifier Code",
                        "requirement": "M",
                        "repeat": 1,
                        "notes": [
                            "C022-01 qualifies C022-02, C022-04, C022-05, C022-06 and C022-08."
                        ]
                    },
                    {
                        "position": "02",
                        "elementId": "1271",
                        "name": "Industry Code",
                        "requirement": "M",
                        "repeat": 1,
                        "notes": [
                            "If C022-08 is used, then C022-02 represents the beginning value in a range of codes."
                        ]
                    },
                    {
                        "position": "03",
                        "elementId": "1250",
                        "name": "Date Time Period Format Qualifier",
                        "requirement": "C",
                        "repeat": 1,
                        "notes": [
                            "P0304",
                            "C022-03 is the date format that will appear in C022-04."
                        ]
                    },
                    {
                        "position": "04",
                        "elementId": "1251",
                        "name": "Date Time Period",
                        "requirement": "C",
                        "repeat": 1
                    },
                    {
                        "position": "05",
                        "elementId": "782",
                        "name": "Monetary Amount",
                        "requirement": "O",
                        "repeat": 1
                    },
                    {
                        "position": "06",
                        "elementId": "380",
                        "name": "Quantity",
                        "requirement": "O",
                        "repeat": 1
                    },
                    {
                        "position": "07",
                        "elementId": "799",
                        "name": "Version Identifier",
                        "requirement": "O",
                        "repeat": 1,
                        "notes": [
                            "C022-07 qualifies C022-01."
                        ]
                    },
                    {
                        "position": "08",
                        "elementId": "1271",
                        "name": "Industry Code",
                        "requirement": "C",
                        "repeat": 1,
                        "notes": [
                            "E0809",
                            "C022-08 represents the ending value in a range of codes."
                        ]
                    },
                    {
                        "position": "09",
                        "elementId": "1073",
                        "name": "Yes/No Condition or Response Code",
                        "requirement": "C",
                        "repeat": 1,
                        "notes": [
                            "C022-09 is used to identify the diagnosis onset as it relates to the diagnosis reported in C022-02. A \"Y\" indicates that the onset occurred prior to admission to the hospital; an \"N\" indicates that the onset did NOT occur prior to admission to the hospital; a \"U\" indicates that it is unknown whether the onset occurred prior to admission to the hospital or not.",
                            "C022-09 would only need to be reported to data collectors requiring this information when C022-01 is \"BF\" (Diagnosis Code) and range of diagnosis codes were NOT given in C022-08."
                        ]
                    }
                ]
            },
            {
                "position": "02",
                "compositeId": "C022",
                "name": "Health Care Code Information",
                "requirement": "O",
                "repeat": 1,
                "components": [
                    {
                        "position": "01",
                        "elementId": "1270",
                        "name": "Code List Qualifier Code",
                        "requirement": "M",
                        "repeat": 1,
                        "notes": [
                            "C022-01 qualifies C022-02, C022-04, C022-05, C022-06 and C022-08."
                        ]
                    },
                    {
                        "position": "02",
                        "elementId": "1271",
                        "name": "Industry Code",
                        "requirement": "M",
                        "repeat": 1,
                        "notes": [
                            "If C022-08 is used, then C022-02 represents the beginning value in a range of codes."
                        ]
                    },
                    {
                        "position": "03",
                        "elementId": "1250",
                        "name": "Date Time Period Format Qualifier",
                        "requirement": "C",
                        "repeat": 1,
                        "notes": [
                            "P0304",
                            "C022-03 is the date format that will appear in C022-04."
                        ]
                    },
                    {
                        "position": "04",
                        "elementId": "1251",
                        "name": "Date Time Period",
                        "requirement": "C",
                        "repeat": 1
                    },
                    {
                        "position": "05",
                        "elementId": "782",
                        "name": "Monetary Amount",
                        "requirement": "O",
                        "repeat": 1
                    },
                    {
                        "position": "06",
                        "elementId": "380",
                        "name": "Quantity",
                        "requirement": "O",
                        "repeat": 1
                    },
                    {
                        "position": "07",
                        "elementId": "799",
                        "name": "Version Identifier",
                        "requirement": "O",
                        "repeat": 1,
                        "notes": [
                            "C022-07 qualifies C022-01."
                        ]
                    },
                    {
                        "position": "08",
                        "elementId": "1271",
                        "name": "Industry Code",
                        "requirement": "C",
                        "repeat": 1,
                        "notes": [
                            "E0809",
                            "C022-08 represents the ending value in a range of codes."
                        ]
                    },
                    {
                        "position": "09",
                        "elementId": "1073",
                        "name": "Yes/No Condition or Response Code",
                        "requirement": "C",
                        "repeat": 1,
                        "notes": [
                            "C022-09 is used to identify the diagnosis onset as it relates to the diagnosis reported in C022-02. A \"Y\" indicates that the onset occurred prior to admission to the hospital; an \"N\" indicates that the onset did NOT occur prior to admission to the hospital; a \"U\" indicates that it is unknown whether the onset occurred prior to admission to the hospital or not.",
                            "C022-09 would only need to be reported to data collectors requiring this information when C022-01 is \"BF\" (Diagnosis Code) and range of diagnosis codes were NOT given in C022-08."
                        ]
                    }
                ]
            },
            {
                "position": "03",
                "compositeId": "C022",
                "name": "Health Care Code Information",
                "requirement": "O",
                "repeat": 1,
                "components": [
                    {
                        "position": "01",
                        "elementId": "1270",
                        "name": "Code List Qualifier Code",
                        "requirement": "M",
                        "repeat": 1,
                        "notes": [
                            "C022-01 qualifies C022-02, C022-04, C022-05, C022-06 and C022-08."
                        ]
                    },
                    {
                        "position": "02",
                        "elementId": "1271",
                        "name": "Industry Code",
                        "requirement": "M",
                        "repeat": 1,
                        "notes": [
                            "If C022-08 is used, then C022-02 represents the beginning value in a range of codes."
                        ]
                    },
                    {
                        "position": "03",
                        "elementId": "1250",
                        "name": "Date Time Period Format Qualifier",
                        "requirement": "C",
                        "repeat": 1,
                        "notes": [
                            "P0304",
                            "C022-03 is the date format that will appear in C022-04."
                        ]
                    },
                    {
                        "position": "04",
                        "elementId": "1251",
                        "name": "Date Time Period",
                        "requirement": "C",
                        "repeat": 1
                    },
                    {
                        "position": "05",
                        "elementId": "782",
                        "name": "Monetary Amount",
                        "requirement": "O",
                        "repeat": 1
                    },
                    {
                        "position": "06",
                        "elementId": "380",
                        "name": "Quantity",
                        "requirement": "O",
                        "repeat": 1
                    },
                    {
                        "position": "07",
                        "elementId": "799",
                        "name": "Version Identifier",
                        "requirement": "O",
                        "repeat": 1,
                        "notes": [
                            "C022-07 qualifies C022-01."
                        ]
                    },
                    {
                        "position": "08",
                        "elementId": "1271",
                        "name": "Industry Code",
                        "requirement": "C",
                        "repeat": 1,
                        "notes": [
                            "E0809",
                            "C022-08 represents the ending value in a range of codes."
                        ]
                    },
                    {
                        "position": "09",
                        "elementId": "1073",
                        "name": "Yes/No Condition or Response Code",
                        "requirement": "C",
                        "repeat": 1,
                        "notes": [
                            "C022-09 is used to identify the diagnosis onset as it relates to the diagnosis reported in C022-02. A \"Y\" indicates that the onset occurred prior to admission to the hospital; an \"N\" indicates that the onset did NOT occur prior to admission to the hospital; a \"U\" indicates that it is unknown whether the onset occurred prior to admission to the hospital or not.",
                            "C022-09 would only need to be reported to data collectors requiring this information when C022-01 is \"BF\" (Diagnosis Code) and range of diagnosis codes were NOT given in C022-08."
                        ]
                    }
                ]
            },
            {
                "position": "04",
                "compositeId": "C022",
                "name": "Health Care Code Information",
                "requirement": "O",
                "repeat": 1,
                "components": [
                    {
                        "position": "01",
                        "elementId": "1270",
                        "name": "Code List Qualifier Code",
                        "requirement": "M",
                        "repeat": 1,
                        "notes": [
                            "C022-01 qualifies C022-02, C022-04, C022-05, C022-06 and C022-08."
                        ]
                    },
                    {
                        "position": "02",
                        "elementId": "1271",
                        "name": "Industry Code",
                        "requirement": "M",
                        "repeat": 1,
                        "notes": [
                            "If C022-08 is used, then C022-02 represents the beginning value in a range of codes."
                        ]
                    },
                    {
                        "position": "03",
                        "elementId": "1250",
                        "name": "Date Time Period Format Qualifier",
                        "requirement": "C",
                        "repeat": 1,
                        "notes": [
                            "P0304",
                            "C022-03 is the date format that will appear in C022-04."
                        ]
                    },
                    {
                        "position": "04",
                        "elementId": "1251",
                        "name": "Date Time Period",
                        "requirement": "C",
                        "repeat": 1
                    },
                    {
                        "position": "05",
                        "elementId": "782",
                        "name": "Monetary Amount",
                        "requirement": "O",
                        "repeat": 1
                    },
                    {
                        "position": "06",
                        "elementId": "380",
                        "name": "Quantity",
                        "requirement": "O",
                        "repeat": 1
                    },
                    {
                        "position": "07",
                        "elementId": "799",
                        "name": "Version Identifier",
                        "requirement": "O",
                        "repeat": 1,
                        "notes": [
                            "C022-07 qualifies C022-01."
                        ]
                    },
                    {
                        "position": "08",
                        "elementId": "1271",
                        "name": "Industry Code",
                        "requirement": "C",
                        "repeat": 1,
                        "notes": [
                            "E0809",
                            "C022-08 represents the ending value in a range of codes."
                        ]
                    },
                    {
                        "position": "09",
                        "elementId": "1073",
                        "name": "Yes/No Condition or Response Code",
                        "requirement": "C",
                        "repeat": 1,
                        "notes": [
                            "C022-09 is used to identify the diagnosis onset as it relates to the diagnosis reported in C022-02. A \"Y\" indicates that the onset occurred prior to admission to the hospital; an \"N\" indicates that the onset did NOT occur prior to admission to the hospital; a \"U\" indicates that it is unknown whether the onset occurred prior to admission to the hospital or not.",
                            "C022-09 would only need to be reported to data collectors requiring this information when C022-01 is \"BF\" (Diagnosis Code) and range of diagnosis codes were NOT given in C022-08."
                        ]
                    }
                ]
            },
            {
                "position": "05",
                "compositeId": "C022",
                "name": "Health Care Code Information",
                "requirement": "O",
                "repeat": 1,
                "components": [
                    {
                        "position": "01",
                        "elementId": "1270",
                        "name": "Code List Qualifier Code",
                        "requirement": "M",
                        "repeat": 1,
                        "notes": [
                            "C022-01 qualifies C022-02, C022-04, C022-05, C022-06 and C022-08."
                        ]
                    },
                    {
                        "position": "02",
                        "elementId": "1271",
                        "name": "Industry Code",
                        "requirement": "M",
                        "repeat": 1,
                        "notes": [
                            "If C022-08 is used, then C022-02 represents the beginning value in a range of codes."
                        ]
                    },
                    {
                        "position": "03",
                        "elementId": "1250",
                        "name": "Date Time Period Format Qualifier",
                        "requirement": "C",
                        "repeat": 1,
                        "notes": [
                            "P0304",
                            "C022-03 is the date format that will appear in C022-04."
                        ]
                    },
                    {
                        "position": "04",
                        "elementId": "1251",
                        "name": "Date Time Period",
                        "requirement": "C",
                        "repeat": 1
                    },
                    {
                        "position": "05",
                        "elementId": "782",
                        "name": "Monetary Amount",
                        "requirement": "O",
                        "repeat": 1
                    },
                    {
                        "position": "06",
                        "elementId": "380",
                        "name": "Quantity",
                        "requirement": "O",
                        "repeat": 1
                    },
                    {
                        "position": "07",
                        "elementId": "799",
                        "name": "Version Identifier",
                        "requirement": "O",
                        "repeat": 1,
                        "notes": [
                            "C022-07 qualifies C022-01."
                        ]
                    },
                    {
                        "position": "08",
                        "elementId": "1271",
                        "name": "Industry Code",
                        "requirement": "C",
                        "repeat": 1,
                        "notes": [
                            "E0809",
                            "C022-08 represents the ending value in a range of codes."
                        ]
                    },
                    {
                        "position": "09",
                        "elementId": "1073",
                        "name": "Yes/No Condition or Response Code",
                        "requirement": "C",
                        "repeat": 1,
                        "notes": [
                            "C022-09 is used to identify the diagnosis onset as it relates to the diagnosis reported in C022-02. A \"Y\" indicates that the onset occurred prior to admission to the hospital; an \"N\" indicates that the onset did NOT occur prior to admission to the hospital; a \"U\" indicates that it is unknown whether the onset occurred prior to admission to the hospital or not.",
                            "C022-09 would only need to be reported to data collectors requiring this information when C022-01 is \"BF\" (Diagnosis Code) and range of diagnosis codes were NOT given in C022-08."
                        ]
                    }
                ]
            },
            {
                "position": "06",
                "compositeId": "C022",
                "name": "Health Care Code Information",
                "requirement": "O",
                "repeat": 1,
                "components": [
                    {
                        "position": "01",
                        "elementId": "1270",
                        "name": "Code List Qualifier Code",
                        "requirement": "M",
                        "repeat": 1,
                        "notes": [
                            "C022-01 qualifies C022-02, C022-04, C022-05, C022-06 and C022-08."
                        ]
                    },
                    {
                        "position": "02",
                        "elementId": "1271",
                        "name": "Industry Code",
                        "requirement": "M",
                        "repeat": 1,
                        "notes": [
                            "If C022-08 is used, then C022-02 represents the beginning value in a range of codes."
                        ]
                    },
                    {
                        "position": "03",
                        "elementId": "1250",
                        "name": "Date Time Period Format Qualifier",
                        "requirement": "C",
                        "repeat": 1,
                        "notes": [
                            "P0304",
                            "C022-03 is the date format that will appear in C022-04."
                        ]
                    },
                    {
                        "position": "04",
                        "elementId": "1251",
                        "name": "Date Time Period",
                        "requirement": "C",
                        "repeat": 1
                    },
                    {
                        "position": "05",
                        "elementId": "782",
                        "name": "Monetary Amount",
                        "requirement": "O",
                        "repeat": 1
                    },
                    {
                        "position": "06",
                        "elementId": "380",
                        "name": "Quantity",
                        "requirement": "O",
                        "repeat": 1
                    },
                    {
                        "position": "07",
                        "elementId": "799",
                        "name": "Version Identifier",
                        "requirement": "O",
                        "repeat": 1,
                        "notes": [
                            "C022-07 qualifies C022-01."
                        ]
                    },
                    {
                        "position": "08",
                        "elementId": "1271",
                        "name": "Industry Code",
                        "requirement": "C",
                        "repeat": 1,
                        "notes": [
                            "E0809",
                            "C022-08 represents the ending value in a range of codes."
                        ]
                    },
                    {
                        "position": "09",
                        "elementId": "1073",
                        "name": "Yes/No Condition or Response Code",
                        "requirement": "C",
                        "repeat": 1,
                        "notes": [
                            "C022-09 is used to identify the diagnosis onset as it relates to the diagnosis reported in C022-02. A \"Y\" indicates that the onset occurred prior to admission to the hospital; an \"N\" indicates that the onset did NOT occur prior to admission to the hospital; a \"U\" indicates that it is unknown whether the onset occurred prior to admission to the hospital or not.",
                            "C022-09 would only need to be reported to data collectors requiring this information when C022-01 is \"BF\" (Diagnosis Code) and range of diagnosis codes were NOT given in C022-08."
                        ]
                    }
                ]
            },
            {
                "position": "07",
                "compositeId": "C022",
                "name": "Health Care Code Information",
                "requirement": "O",
                "repeat": 1,
                "components": [
                    {
                        "position": "01",
                        "elementId": "1270",
                        "name": "Code List Qualifier Code",
                        "requirement": "M",
                        "repeat": 1,
                        "notes": [
                            "C022-01 qualifies C022-02, C022-04, C022-05, C022-06 and C022-08."
                        ]
                    },
                    {
                        "position": "02",
                        "elementId": "1271",
                        "name": "Industry Code",
                        "requirement": "M",
                        "repeat": 1,
                        "notes": [
                            "If C022-08 is used, then C022-02 represents the beginning value in a range of codes."
                        ]
                    },
                    {
                        "position": "03",
                        "elementId": "1250",
                        "name": "Date Time Period Format Qualifier",
                        "requirement": "C",
                        "repeat": 1,
                        "notes": [
                            "P0304",
                            "C022-03 is the date format that will appear in C022-04."
                        ]
                    },
                    {
                        "position": "04",
                        "elementId": "1251",
                        "name": "Date Time Period",
                        "requirement": "C",
                        "repeat": 1
                    },
                    {
                        "position": "05",
                        "elementId": "782",
                        "name": "Monetary Amount",
                        "requirement": "O",
                        "repeat": 1
                    },
                    {
                        "position": "06",
                        "elementId": "380",
                        "name": "Quantity",
                        "requirement": "O",
                        "repeat": 1
                    },
                    {
                        "position": "07",
                        "elementId": "799",
                        "name": "Version Identifier",
                        "requirement": "O",
                        "repeat": 1,
                        "notes": [
                            "C022-07 qualifies C022-01."
                        ]
                    },
                    {
                        "position": "08",
                        "elementId": "1271",
                        "name": "Industry Code",
                        "requirement": "C",
                        "repeat": 1,
                        "notes": [
                            "E0809",
                            "C022-08 represents the ending value in a range of codes."
                        ]
                    },
                    {
                        "position": "09",
                        "elementId": "1073",
                        "name": "Yes/No Condition or Response Code",
                        "requirement": "C",
                        "repeat": 1,
                        "notes": [
                            "C022-09 is used to identify the diagnosis onset as it relates to the diagnosis reported in C022-02. A \"Y\" indicates that the onset occurred prior to admission to the hospital; an \"N\" indicates that the onset did NOT occur prior to admission to the hospital; a \"U\" indicates that it is unknown whether the onset occurred prior to admission to the hospital or not.",
                            "C022-09 would only need to be reported to data collectors requiring this information when C022-01 is \"BF\" (Diagnosis Code) and range of diagnosis codes were NOT given in C022-08."
                        ]
                    }
                ]
            },
            {
                "position": "08",
                "compositeId": "C022",
                "name": "Health Care Code Information",
                "requirement": "O",
                "repeat": 1,
                "components": [
                    {
                        "position": "01",
                        "elementId": "1270",
                        "name": "Code List Qualifier Code",
                        "requirement": "M",
                        "repeat": 1,
                        "notes": [
                            "C022-01 qualifies C022-02, C022-04, C022-05, C022-06 and C022-08."
                        ]
                    },
                    {
                        "position": "02",
                        "elementId": "1271",
                        "name": "Industry Code",
                        "requirement": "M",
                        "repeat": 1,
                        "notes": [
                            "If C022-08 is used, then C022-02 represents the beginning value in a range of codes."
                        ]
                    },
                    {
                        "position": "03",
                        "elementId": "1250",
                        "name": "Date Time Period Format Qualifier",
                        "requirement": "C",
                        "repeat": 1,
                        "notes": [
                            "P0304",
                            "C022-03 is the date format that will appear in C022-04."
                        ]
                    },
                    {
                        "position": "04",
                        "elementId": "1251",
                        "name": "Date Time Period",
                        "requirement": "C",
                        "repeat": 1
                    },
                    {
                        "position": "05",
                        "elementId": "782",
                        "name": "Monetary Amount",
                        "requirement": "O",
                        "repeat": 1
                    },
                    {
                        "position": "06",
                        "elementId": "380",
                        "name": "Quantity",
                        "requirement": "O",
                        "repeat": 1
                    },
                    {
                        "position": "07",
                        "elementId": "799",
                        "name": "Version Identifier",
                        "requirement": "O",
                        "repeat": 1,
                        "notes": [
                            "C022-07 qualifies C022-01."
                        ]
                    },
                    {
                        "position": "08",
                        "elementId": "1271",
                        "name": "Industry Code",
                        "requirement": "C",
                        "repeat": 1,
                        "notes": [
                            "E0809",
                            "C022-08 represents the ending value in a range of codes."
                        ]
                    },
                    {
                        "position": "09",
                        "elementId": "1073",
                        "name": "Yes/No Condition or Response Code",
                        "requirement": "C",
                        "repeat": 1,
                        "notes": [
                            "C022-09 is used to identify the diagnosis onset as it relates to the diagnosis reported in C022-02. A \"Y\" indicates that the onset occurred prior to admission to the hospital; an \"N\" indicates that the onset did NOT occur prior to admission to the hospital; a \"U\" indicates that it is unknown whether the onset occurred prior to admission to the hospital or not.",
                            "C022-09 would only need to be reported to data collectors requiring this information when C022-01 is \"BF\" (Diagnosis Code) and range of diagnosis codes were NOT given in C022-08."
                        ]
                    }
                ]
            },
            {
                "position": "09",
                "compositeId": "C022",
                "name": "Health Care Code Information",
                "requirement": "O",
                "repeat": 1,
                "components": [
                    {
                        "position": "01",
                        "elementId": "1270",
                        "name": "Code List Qualifier Code",
                        "requirement": "M",
                        "repeat": 1,
                        "notes": [
                            "C022-01 qualifies C022-02, C022-04, C022-05, C022-06 and C022-08."
                        ]
                    },
                    {
                        "position": "02",
                        "elementId": "1271",
                        "name": "Industry Code",
                        "requirement": "M",
                        "repeat": 1,
                        "notes": [
                            "If C022-08 is used, then C022-02 represents the beginning value in a range of codes."
                        ]
                    },
                    {
                        "position": "03",
                        "elementId": "1250",
                        "name": "Date Time Period Format Qualifier",
                        "requirement": "C",
                        "repeat": 1,
                        "notes": [
                            "P0304",
                            "C022-03 is the date format that will appear in C022-04."
                        ]
                    },
                    {
                        "position": "04",
                        "elementId": "1251",
                        "name": "Date Time Period",
                        "requirement": "C",
                        "repeat": 1
                    },
                    {
                        "position": "05",
                        "elementId": "782",
                        "name": "Monetary Amount",
                        "requirement": "O",
                        "repeat": 1
                    },
                    {
                        "position": "06",
                        "elementId": "380",
                        "name": "Quantity",
                        "requirement": "O",
                        "repeat": 1
                    },
                    {
                        "position": "07",
                        "elementId": "799",
                        "name": "Version Identifier",
                        "requirement": "O",
                        "repeat": 1,
                        "notes": [
                            "C022-07 qualifies C022-01."
                        ]
                    },
                    {
                        "position": "08",
                        "elementId": "1271",
                        "name": "Industry Code",
                        "requirement": "C",
                        "repeat": 1,
                        "notes": [
                            "E0809",
                            "C022-08 represents the ending value in a range of codes."
                        ]
                    },
                    {
                        "position": "09",
                        "elementId": "1073",
                        "name": "Yes/No Condition or Response Code",
                        "requirement": "C",
                        "repeat": 1,
                        "notes": [
                            "C022-09 is used to identify the diagnosis onset as it relates to the diagnosis reported in C022-02. A \"Y\" indicates that the onset occurred prior to admission to the hospital; an \"N\" indicates that the onset did NOT occur prior to admission to the hospital; a \"U\" indicates that it is unknown whether the onset occurred prior to admission to the hospital or not.",
                            "C022-09 would only need to be reported to data collectors requiring this information when C022-01 is \"BF\" (Diagnosis Code) and range of diagnosis codes were NOT given in C022-08."
                        ]
                    }
                ]
            },
            {
                "position": "10",
                "compositeId": "C022",
                "name": "Health Care Code Information",
                "requirement": "O",
                "repeat": 1,
                "components": [
                    {
                        "position": "01",
                        "elementId": "1270",
                        "name": "Code List Qualifier Code",
                        "requirement": "M",
                        "repeat": 1,
                        "notes": [
                            "C022-01 qualifies C022-02, C022-04, C022-05, C022-06 and C022-08."
                        ]
                    },
                    {
                        "position": "02",
                        "elementId": "1271",
                        "name": "Industry Code",
                        "requirement": "M",
                        "repeat": 1,
                        "notes": [
                            "If C022-08 is used, then C022-02 represents the beginning value in a range of codes."
                        ]
                    },
                    {
                        "position": "03",
                        "elementId": "1250",
                        "name": "Date Time Period Format Qualifier",
                        "requirement": "C",
                        "repeat": 1,
                        "notes": [
                            "P0304",
                            "C022-03 is the date format that will appear in C022-04."
                        ]
                    },
                    {
                        "position": "04",
                        "elementId": "1251",
                        "name": "Date Time Period",
                        "requirement": "C",
                        "repeat": 1
                    },
                    {
                        "position": "05",
                        "elementId": "782",
                        "name": "Monetary Amount",
                        "requirement": "O",
                        "repeat": 1
                    },
                    {
                        "position": "06",
                        "elementId": "380",
                        "name": "Quantity",
                        "requirement": "O",
                        "repeat": 1
                    },
                    {
                        "position": "07",
                        "elementId": "799",
                        "name": "Version Identifier",
                        "requirement": "O",
                        "repeat": 1,
                        "notes": [
                            "C022-07 qualifies C022-01."
                        ]
                    },
                    {
                        "position": "08",
                        "elementId": "1271",
                        "name": "Industry Code",
                        "requirement": "C",
                        "repeat": 1,
                        "notes": [
                            "E0809",
                            "C022-08 represents the ending value in a range of codes."
                        ]
                    },
                    {
                        "position": "09",
                        "elementId": "1073",
                        "name": "Yes/No Condition or Response Code",
                        "requirement": "C",
                        "repeat": 1,
                        "notes": [
                            "C022-09 is used to identify the diagnosis onset as it relates to the diagnosis reported in C022-02. A \"Y\" indicates that the onset occurred prior to admission to the hospital; an \"N\" indicates that the onset did NOT occur prior to admission to the hospital; a \"U\" indicates that it is unknown whether the onset occurred prior to admission to the hospital or not.",
                            "C022-09 would only need to be reported to data collectors requiring this information when C022-01 is \"BF\" (Diagnosis Code) and range of diagnosis codes were NOT given in C022-08."
                        ]
                    }
                ]
            },
            {
                "position": "11",
                "compositeId": "C022",
                "name": "Health Care Code Information",
                "requirement": "O",
                "repeat": 1,
                "components": [
                    {
                        "position": "01",
                        "elementId": "1270",
                        "name": "Code List Qualifier Code",
                        "requirement": "M",
                        "repeat": 1,
                        "notes": [
                            "C022-01 qualifies C022-02, C022-04, C022-05, C022-06 and C022-08."
                        ]
                    },
                    {
                        "position": "02",
                        "elementId": "1271",
                        "name": "Industry Code",
                        "requirement": "M",
                        "repeat": 1,
                        "notes": [
                            "If C022-08 is used, then C022-02 represents the beginning value in a range of codes."
                        ]
                    },
                    {
                        "position": "03",
                        "elementId": "1250",
                        "name": "Date Time Period Format Qualifier",
                        "requirement": "C",
                        "repeat": 1,
                        "notes": [
                            "P0304",
                            "C022-03 is the date format that will appear in C022-04."
                        ]
                    },
                    {
                        "position": "04",
                        "elementId": "1251",
                        "name": "Date Time Period",
                        "requirement": "C",
                        "repeat": 1
                    },
                    {
                        "position": "05",
                        "elementId": "782",
                        "name": "Monetary Amount",
                        "requirement": "O",
                        "repeat": 1
                    },
                    {
                        "position": "06",
                        "elementId": "380",
                        "name": "Quantity",
                        "requirement": "O",
                        "repeat": 1
                    },
                    {
                        "position": "07",
                        "elementId": "799",
                        "name": "Version Identifier",
                        "requirement": "O",
                        "repeat": 1,
                        "notes": [
                            "C022-07 qualifies C022-01."
                        ]
                    },
                    {
                        "position": "08",
                        "elementId": "1271",
                        "name": "Industry Code",
                        "requirement": "C",
                        "repeat": 1,
                        "notes": [
                            "E0809",
                            "C022-08 represents the ending value in a range of codes."
                        ]
                    },
                    {
                        "position": "09",
                        "elementId": "1073",
                        "name": "Yes/No Condition or Response Code",
                        "requirement": "C",
                        "repeat": 1,
                        "notes": [
                            "C022-09 is used to identify the diagnosis onset as it relates to the diagnosis reported in C022-02. A \"Y\" indicates that the onset occurred prior to admission to the hospital; an \"N\" indicates that the onset did NOT occur prior to admission to the hospital; a \"U\" indicates that it is unknown whether the onset occurred prior to admission to the hospital or not.",
                            "C022-09 would only need to be reported to data collectors requiring this information when C022-01 is \"BF\" (Diagnosis Code) and range of diagnosis codes were NOT given in C022-08."
                        ]
                    }
                ]
            },
            {
                "position": "12",
                "compositeId": "C022",
                "name": "Health Care Code Information",
                "requirement": "O",
                "repeat": 1,
                "components": [
                    {
                        "position": "01",
                        "elementId": "1270",
                        "name": "Code List Qualifier Code",
                        "requirement": "M",
                        "repeat": 1,
                        "notes": [
                            "C022-01 qualifies C022-02, C022-04, C022-05, C022-06 and C022-08."
                        ]
                    },
                    {
                        "position": "02",
                        "elementId": "1271",
                        "name": "Industry Code",
                        "requirement": "M",
                        "repeat": 1,
                        "notes": [
                            "If C022-08 is used, then C022-02 represents the beginning value in a range of codes."
                        ]
                    },
                    {
                        "position": "03",
                        "elementId": "1250",
                        "name": "Date Time Period Format Qualifier",
                        "requirement": "C",
                        "repeat": 1,
                        "notes": [
                            "P0304",
                            "C022-03 is the date format that will appear in C022-04."
                        ]
                    },
                    {
                        "position": "04",
                        "elementId": "1251",
                        "name": "Date Time Period",
                        "requirement": "C",
                        "repeat": 1
                    },
                    {
                        "position": "05",
                        "elementId": "782",
                        "name": "Monetary Amount",
                        "requirement": "O",
                        "repeat": 1
                    },
                    {
                        "position": "06",
                        "elementId": "380",
                        "name": "Quantity",
                        "requirement": "O",
                        "repeat": 1
                    },
                    {
                        "position": "07",
                        "elementId": "799",
                        "name": "Version Identifier",
                        "requirement": "O",
                        "repeat": 1,
                        "notes": [
                            "C022-07 qualifies C022-01."
                        ]
                    },
                    {
                        "position": "08",
                        "elementId": "1271",
                        "name": "Industry Code",
                        "requirement": "C",
                        "repeat": 1,
                        "notes": [
                            "E0809",
                            "C022-08 represents the ending value in a range of codes."
                        ]
                    },
                    {
                        "position": "09",
                        "elementId": "1073",
                        "name": "Yes/No Condition or Response Code",
                        "requirement": "C",
                        "repeat": 1,
                        "notes": [
                            "C022-09 is used to identify the diagnosis onset as it relates to the diagnosis reported in C022-02. A \"Y\" indicates that the onset occurred prior to admission to the hospital; an \"N\" indicates that the onset did NOT occur prior to admission to the hospital; a \"U\" indicates that it is unknown whether the onset occurred prior to admission to the hospital or not.",
                            "C022-09 would only need to be reported to data collectors requiring this information when C022-01 is \"BF\" (Diagnosis Code) and range of diagnosis codes were NOT given in C022-08."
                        ]
                    }
                ]
            }
        ]
    },
    "HL": {
        "name": "Hierarchical Level",
        "purpose": "To identify dependencies among and the content of hierarchically related groups of data segments",
        "elements": [
            {
                "position": "01",
                "elementId": "628",
                "name": "Hierarchical ID Number",
                "requirement": "M",
                "repeat": 1,
                "notes": [
                    "HL01 shall contain a unique alphanumeric number for each occurrence of the HL segment in the transaction set. For example, HL01 could be used to indicate the number of occurrences of the HL segment, in which case the value of HL01 would be \"1\" for the initial HL segment and would be incremented by one in each subsequent HL segment within the transaction."
                ]
            },
            {
                "position": "02",
                "elementId": "734",
                "name": "Hierarchical Parent ID Number",
                "requirement": "O",
                "repeat": 1,
                "notes": [
                    "HL02 identifies the hierarchical ID number of the HL segment to which the current HL segment is subordinate."
                ]
            },
            {
                "position": "03",
                "elementId": "735",
                "name": "Hierarchical Level Code",
                "requirement": "M",
                "repeat": 1,
                "notes": [
                    "HL03 indicates the context of the series of segments following the current HL segment up to the next occurrence of an HL segment in the transaction. For example, HL03 is used to indicate that subsequent segments in the HL loop form a logical grouping of data referring to shipment, order, or item-level information."
                ]
            },
            {
                "position": "04",
                "elementId": "736",
                "name": "Hierarchical Child Code",
                "requirement": "O",
                "repeat": 1,
                "notes": [
                    "HL04 indicates whether or not there are subordinate (or child) HL segments related to the current HL segment."
                ]
            }
        ]
    },
    "IEA": {
        "name": "Interchange Control Trailer",
        "purpose": "To define the end of an interchange of zero or more functional groups and interchange-related control segments",
        "elements": [
            {
                "position": "01",
                "elementId": "I16",
                "name": "Number of Included Functional Groups",
                "requirement": "M",
                "repeat": 1
            },
            {
                "position": "02",
                "elementId": "I12",
                "name": "Interchange Control Number",
                "requirement": "M",
                "repeat": 1
            }
        ]
    },
    "ISA": {
        "name": "Interchange Control Header",
        "purpose": "To start and identify an interchange of zero or more functional groups and interchange-related control segments",
        "elements": [
            {
                "position": "01",
                "elementId": "I01",
                "name": "Authorization Information Qualifier",
                "requirement": "M",
                "repeat": 1
            },
            {
                "position": "02",
                "elementId": "I02",
                "name": "Authorization Information",
                "requirement": "M",
                "repeat": 1
            },
            {
                "position": "03",
                "elementId": "I03",
                "name": "Security Information Qualifier",
                "requirement": "M",
                "repeat": 1
            },
            {
                "position": "04",
                "elementId": "I04",
                "name": "Security Information",
                "requirement": "M",
                "repeat": 1
            },
            {
                "position": "05",
                "elementId": "I05",
                "name": "Interchange ID Qualifier",
                "requirement": "M",
                "repeat": 1
            },
            {
                "position": "06",
                "elementId": "I06",
                "name": "Interchange Sender ID",
                "requirement": "M",
                "repeat": 1
            },
            {
                "position": "07",
                "elementId": "I05",
                "name": "Interchange ID Qualifier",
                "requirement": "M",
                "repeat": 1
            },
            {
                "position": "08",
                "elementId": "I07",
                "name": "Interchange Receiver ID",
                "requirement": "M",
                "repeat": 1
            },
            {
                "position": "09",
                "elementId": "I08",
                "name": "Interchange Date",
                "requirement": "M",
                "repeat": 1
            },
            {
                "position": "10",
                "elementId": "I09",
                "name": "Interchange Time",
                "requirement": "M",
                "repeat": 1
            },
            {
                "position": "11",
                "elementId": "I65",
                "name": "Repetition Separator",
                "requirement": "M",
                "repeat": 1
            },
            {
                "position": "12",
                "elementId": "I11",
                "name": "Interchange Control Version Number",
                "requirement": "M",
                "repeat": 1
            },
            {
                "position": "13",
                "elementId": "I12",
                "name": "Interchange Control Number",
                "requirement": "M",
                "repeat": 1
            },
            {
                "position": "14",
                "elementId": "I13",
                "name": "Acknowledgment Requested",
                "requirement": "M",
                "repeat": 1
            },
            {
                "position": "15",
                "elementId": "I14",
                "name": "Interchange Usage Indicator",
                "requirement": "M",
                "repeat": 1
            },
            {
                "position": "16",
                "elementId": "I15",
                "name": "Component Element Separator",
                "requirement": "M",
                "repeat": 1
            }
        ]
    },
    "LQ": {
        "name": "Industry Code Identification",
        "purpose": "To identify standard industry codes",
        "elements": [
            {
                "position": "01",
                "elementId": "1270",
                "name": "Code List Qualifier Code",
                "requirement": "O",
                "repeat": 1,
                "notes": [
                    "C0102"
                ]
            },
            {
                "position": "02",
                "elementId": "1271",
                "name": "Industry Code",
                "requirement": "C",
                "repeat": 1
            }
        ]
    },
    "LX": {
        "name": "Transaction Set Line Number",
        "purpose": "To reference a line number in a transaction set",
        "elements": [
            {
                "position": "01",
                "elementId": "554",
                "name": "Assigned Number",
                "requirement": "M",
                "repeat": 1
            }
        ]
    },
    "MIA": {
        "name": "Medicare Inpatient Adjudication",
        "purpose": "To provide claim-level data related to the adjudication of Medicare inpatient claims",
        "elements": [
            {
                "position": "01",
                "elementId": "380",
                "name": "Quantity",
                "requirement": "M",
                "repeat": 1,
                "notes": [
                    "MIA01 is the covered days."
                ]
            },
            {
                "position": "02",
                "elementId": "782",
                "name": "Monetary Amount",
                "requirement": "O",
                "repeat": 1,
                "notes": [
                    "MIA02 is the Prospective Payment System (PPS) Operating Outlier amount."
                ]
            },
            {
                "position": "03",
                "elementId": "380",
                "name": "Quantity",
                "requirement": "O",
                "repeat": 1,
                "notes": [
                    "MIA03 is the lifetime psychiatric days."
                ]
            },
            {
                "position": "04",
                "elementId": "782",
                "name": "Monetary Amount",
                "requirement": "O",
                "repeat": 1,
                "notes": [
                    "MIA04 is the Diagnosis Related Group (DRG) amount."
                ]
            },
            {
                "position": "05",
                "elementId": "127",
                "name": "Reference Identification",
                "requirement": "O",
                "repeat": 1,
                "notes": [
                    "MIA05 is the Claim Payment Remark Code. See Code Source 411."
                ]
            },
            {
                "position": "06",
                "elementId": "782",
                "name": "Monetary Amount",
                "requirement": "O",
                "repeat": 1,
                "notes": [
                    "MIA06 is the disproportionate share amount."
                ]
            },
            {
                "position": "07",
                "elementId": "782",
                "name": "Monetary Amount",
                "requirement": "O",
                "repeat": 1,
                "notes": [
                    "MIA07 is the Medicare Secondary Payer (MSP) pass-through amount."
                ]
            },
            {
                "position": "08",
                "elementId": "782",
                "name": "Monetary Amount",
                "requirement": "O",
                "repeat": 1,
                "notes": [
                    "MIA08 is the total Prospective Payment System (PPS) capital amount."
                ]
            },
            {
                "position": "09",
                "elementId": "782",
                "name": "Monetary Amount",
                "requirement": "O",
                "repeat": 1,
                "notes": [
                    "MIA09 is the Prospective Payment System (PPS) capital, federal specific portion, Diagnosis Related Group (DRG) amount."
                ]
            },
            {
                "position": "10",
                "elementId": "782",
                "name": "Monetary Amount",
                "requirement": "O",
                "repeat": 1,
                "notes": [
                    "MIA10 is the Prospective Payment System (PPS) capital, hospital specific portion, Diagnosis Related Group (DRG), amount."
                ]
            },
            {
                "position": "11",
                "elementId": "782",
                "name": "Monetary Amount",
                "requirement": "O",
                "repeat": 1,
                "notes": [
                    "MIA11 is the Prospective Payment System (PPS) capital, disproportionate share, hospital Diagnosis Related Group (DRG) amount."
                ]
            },
            {
                "position": "12",
                "elementId": "782",
                "name": "Monetary Amount",
                "requirement": "O",
                "repeat": 1,
                "notes": [
                    "MIA12 is the old capital amount."
                ]
            },
            {
                "position": "13",
                "elementId": "782",
                "name": "Monetary Amount",
                "requirement": "O",
                "repeat": 1,
                "notes": [
                    "MIA13 is the Prospective Payment System (PPS) capital indirect medical education claim amount."
                ]
            },
            {
                "position": "14",
                "elementId": "782",
                "name": "Monetary Amount",
                "requirement": "O",
                "repeat": 1,
                "notes": [
                    "MIA14 is hospital specific Diagnosis Related Group (DRG) Amount."
                ]
            },
            {
                "position": "15",
                "elementId": "380",
                "name": "Quantity",
                "requirement": "O",
                "repeat": 1,
                "notes": [
                    "MIA15 is the cost report days."
                ]
            },
            {
                "position": "16",
                "elementId": "782",
                "name": "Monetary Amount",
                "requirement": "O",
                "repeat": 1,
                "notes": [
                    "MIA16 is the federal specific Diagnosis Related Group (DRG) amount."
                ]
            },
            {
                "position": "17",
                "elementId": "782",
                "name": "Monetary Amount",
                "requirement": "O",
                "repeat": 1,
                "notes": [
                    "MIA17 is the Prospective Payment System (PPS) Capital Outlier amount."
                ]
            },
            {
                "position": "18",
                "elementId": "782",
                "name": "Monetary Amount",
                "requirement": "O",
                "repeat": 1,
                "notes": [
                    "MIA18 is the indirect teaching amount."
                ]
            },
            {
                "position": "19",
                "elementId": "782",
                "name": "Monetary Amount",
                "requirement": "O",
                "repeat": 1,
                "notes": [
                    "MIA19 is the professional component amount billed but not payable."
                ]
            },
            {
                "position": "20",
                "elementId": "127",
                "name": "Reference Identification",
                "requirement": "O",
                "repeat": 1,
                "notes": [
                    "MIA20 is the Claim Payment Remark Code. See Code Source 411."
                ]
            },
            {
                "position": "21",
                "elementId": "127",
                "name": "Reference Identification",
                "requirement": "O",
                "repeat": 1,
                "notes": [
                    "MIA21 is the Claim Payment Remark Code. See Code Source 411."
                ]
            },
            {
                "position": "22",
                "elementId": "127",
                "name": "Reference Identification",
                "requirement": "O",
                "repeat": 1,
                "notes": [
                    "MIA22 is the Claim Payment Remark Code. See Code Source 411."
                ]
            },
            {
                "position": "23",
                "elementId": "127",
                "name": "Reference Identification",
                "requirement": "O",
                "repeat": 1,
                "notes": [
                    "MIA23 is the Claim Payment Remark Code. See Code Source 411."
                ]
            },
            {
                "position": "24",
                "elementId": "782",
                "name": "Monetary Amount",
                "requirement": "O",
                "repeat": 1,
                "notes": [
                    "MIA24 is the capital exception amount."
                ]
            }
        ]
    },
    "MOA": {
        "name": "Medicare Outpatient Adjudication",
        "purpose": "To convey claim-level data related to the adjudication of Medicare claims not related to an inpatient setting",
        "elements": [
            {
                "position": "01",
                "elementId": "954",
                "name": "Percentage as Decimal",
                "requirement": "O",
                "repeat": 1,
                "notes": [
                    "MOA01 is the reimbursement rate."
                ]
            },
            {
                "position": "02",
                "elementId": "782",
                "name": "Monetary Amount",
                "requirement": "O",
                "repeat": 1,
                "notes": [
                    "MOA02 is the claim Health Care Financing Administration Common Procedural Coding System (HCPCS) payable amount."
                ]
            },
            {
                "position": "03",
                "elementId": "127",
                "name": "Reference Identification",
                "requirement": "O",
                "repeat": 1,
                "notes": [
                    "MOA03 is the Claim Payment Remark Code. See Code Source 411."
                ]
            },
            {
                "position": "04",
                "elementId": "127",
                "name": "Reference Identification",
                "requirement": "O",
                "repeat": 1,
                "notes": [
                    "MOA04 is the Claim Payment Remark Code. See Code Source 411."
                ]
            },
            {
                "position": "05",
                "elementId": "127",
                "name": "Reference Identification",
                "requirement": "O",
                "repeat": 1,
                "notes": [
                    "MOA05 is the Claim Payment Remark Code. See Code Source 411."
                ]
            },
            {
                "position": "06",
                "elementId": "127",
                "name": "Reference Identification",
                "requirement": "O",
                "repeat": 1,
                "notes": [
                    "MOA06 is the Claim Payment Remark Code. See Code Source 411."
                ]
            },
            {
                "position": "07",
                "elementId": "127",
                "name": "Reference Identification",
                "requirement": "O",
                "repeat": 1,
                "notes": [
                    "MOA07 is the Claim Payment Remark Code. See Code Source 411."
                ]
            },
            {
                "position": "08",
                "elementId": "782",
                "name": "Monetary Amount",
                "requirement": "O",
                "repeat": 1,
                "notes": [
                    "MOA08 is the End Stage Renal Disease (ESRD) payment amount."
                ]
            },
            {
                "position": "09",
                "elementId": "782",
                "name": "Monetary Amount",
                "requirement": "O",
                "repeat": 1,
                "notes": [
                    "MOA09 is the professional component amount billed but not payable."
                ]
            }
        ]
    },
    "N1": {
        "name": "Party Identification",
        "purpose": "To identify a party by type of organization, name, and code",
        "elements": [
            {
                "position": "01",
                "elementId": "98",
                "name": "Entity Identifier Code",
                "requirement": "M",
                "repeat": 1
            },
            {
                "position": "02",
                "elementId": "93",
                "name": "Name",
                "requirement": "C",
                "repeat": 1,
                "notes": [
                    "R0203"
                ]
            },
            {
                "position": "03",
                "elementId": "66",
                "name": "Identification Code Qualifier",
                "requirement": "C",
                "repeat": 1,
                "notes": [
                    "P0304"
                ]
            },
            {
                "position": "04",
                "elementId": "67",
                "name": "Identification Code",
                "requirement": "C",
                "repeat": 1,
                "notes": [
                    "This segment, used alone, provides the most efficient method of providing organizational identification. To obtain this efficiency the \"ID Code\" (N104) must provide a key to the table maintained by the transaction processing party."
                ]
            },
            {
                "position": "05",
                "elementId": "706",
                "name": "Entity Relationship Code",
                "requirement": "O",
                "repeat": 1,
                "notes": [
                    "N105 and N106 further define the type of entity in N101."
                ]
            },
            {
                "position": "06",
                "elementId": "98",
                "name": "Entity Identifier Code",
                "requirement": "O",
                "repeat": 1
            }
        ]
    },
    "N3": {
        "name": "Party Location",
        "purpose": "To specify the location of the named party",
        "elements": [
            {
                "position": "01",
                "elementId": "166",
                "name": "Address Information",
                "requirement": "M",
                "repeat": 1
            },
            {
                "position": "02",
                "elementId": "166",
                "name": "Address Information",
                "requirement": "O",
                "repeat": 1
            }
        ]
    },
    "N4": {
        "name": "Geographic Location",
        "purpose": "To specify the geographic place of the named party",
        "elements": [
            {
                "position": "01",
                "elementId": "19",
                "name": "City Name",
                "requirement": "O",
                "repeat": 1,
                "notes": [
                    "A combination of either N401 through N404, or N405 and N406 may be adequate to specify a location."
                ]
            },
            {
                "position": "02",
                "elementId": "156",
                "name": "State or Province Code",
                "requirement": "C",
                "repeat": 1,
                "notes": [
                    "E0207",
                    "N402 is required only if city name (N401) is in the U.S. or Canada."
                ]
            },
            {
                "position": "03",
                "elementId": "116",
                "name": "Postal Code",
                "requirement": "O",
                "repeat": 1
            },
            {
                "position": "04",
                "elementId": "26",
                "name": "Country Code",
                "requirement": "C",
                "repeat": 1
            },
            {
                "position": "05",
                "elementId": "309",
                "name": "Location Qualifier",
                "requirement": "C",
                "repeat": 1
            },
            {
                "position": "06",
                "elementId": "310",
                "name": "Location Identifier",
                "requirement": "O",
                "repeat": 1,
                "notes": [
                    "C0605"
                ]
            },
            {
                "position": "07",
                "elementId": "1715",
                "name": "Country Subdivision Code",
                "requirement": "C",
                "repeat": 1,
                "notes": [
                    "C0704"
                ]
            }
        ]
    },
    "NM1": {
        "name": "Individual or Organizational Name",
        "purpose": "To supply the full name of an individual or organizational entity",
        "elements": [
            {
                "position": "01",
                "elementId": "98",
                "name": "Entity Identifier Code",
                "requirement": "M",
                "repeat": 1
            },
            {
                "position": "02",
                "elementId": "1065",
                "name": "Entity Type Qualifier",
                "requirement": "M",
                "repeat": 1,
                "notes": [
                    "NM102 qualifies NM103."
                ]
            },
            {
                "position": "03",
                "elementId": "1035",
                "name": "Name Last or Organization Name",
                "requirement": "C",
                "repeat": 1
            },
            {
                "position": "04",
                "elementId": "1036",
                "name": "Name First",
                "requirement": "O",
                "repeat": 1
            },
            {
                "position": "05",
                "elementId": "1037",
                "name": "Name Middle",
                "requirement": "O",
                "repeat": 1
            },
            {
                "position": "06",
                "elementId": "1038",
                "name": "Name Prefix",
                "requirement": "O",
                "repeat": 1
            },
            {
                "position": "07",
                "elementId": "1039",
                "name": "Name Suffix",
                "requirement": "O",
                "repeat": 1
            },
            {
                "position": "08",
                "elementId": "66",
                "name": "Identification Code Qualifier",
                "requirement": "C",
                "repeat": 1,
                "notes": [
                    "P0809"
                ]
            },
            {
                "position": "09",
                "elementId": "67",
                "name": "Identification Code",
                "requirement": "C",
                "repeat": 1
            },
            {
                "position": "10",
                "elementId": "706",
                "name": "Entity Relationship Code",
                "requirement": "C",
                "repeat": 1,
                "notes": [
                    "NM110 and NM111 further define the type of entity in NM101."
                ]
            },
            {
                "position": "11",
                "elementId": "98",
                "name": "Entity Identifier Code",
                "requirement": "O",
                "repeat": 1,
                "notes": [
                    "C1110"
                ]
            },
            {
                "position": "12",
                "elementId": "1035",
                "name": "Name Last or Organization Name",
                "requirement": "O",
                "repeat": 1,
                "notes": [
                    "C1203",
                    "NM112 can identify a second surname."
                ]
            }
        ]
    },
    "PAT": {
        "name": "Patient Information",
        "purpose": "To supply patient information",
        "elements": [
            {
                "position": "01",
                "elementId": "1069",
                "name": "Individual Relationship Code",
                "requirement": "O",
                "repeat": 1
            },
            {
                "position": "02",
                "elementId": "1384",
                "name": "Patient Location Code",
                "requirement": "O",
                "repeat": 1
            },
            {
                "position": "03",
                "elementId": "584",
                "name": "Employment Status Code",
                "requirement": "O",
                "repeat": 1
            },
            {
                "position": "04",
                "elementId": "1220",
                "name": "Student Status Code",
                "requirement": "O",
                "repeat": 1
            },
            {
                "position": "05",
                "elementId": "1250",
                "name": "Date Time Period Format Qualifier",
                "requirement": "C",
                "repeat": 1,
                "notes": [
                    "P0506"
                ]
            },
            {
                "position": "06",
                "elementId": "1251",
                "name": "Date Time Period",
                "requirement": "C",
                "repeat": 1,
                "notes": [
                    "PAT06 is the date of death."
                ]
            },
            {
                "position": "07",
                "elementId": "355",
                "name": "Unit or Basis for Measurement Code",
                "requirement": "C",
                "repeat": 1,
                "notes": [
                    "P0708"
                ]
            },
            {
                "position": "08",
                "elementId": "81",
                "name": "Weight",
                "requirement": "C",
                "repeat": 1,
                "notes": [
                    "PAT08 is the patient's weight."
                ]
            },
            {
                "position": "09",
                "elementId": "1073",
                "name": "Yes/No Condition or Response Code",
                "requirement": "O",
                "repeat": 1,
                "notes": [
                    "PAT09 indicates whether the patient is pregnant or not pregnant. Code \"Y\" indicates the patient is pregnant; code \"N\" indicates the patient is not pregnant."
                ]
            }
        ]
    },
    "PER": {
        "name": "Administrative Communications Contact",
        "purpose": "To identify a person or office to whom administrative communications should be directed",
        "elements": [
            {
                "position": "01",
                "elementId": "366",
                "name": "Contact Function Code",
                "requirement": "M",
                "repeat": 1
            },
            {
                "position": "02",
                "elementId": "93",
                "name": "Name",
                "requirement": "O",
                "repeat": 1
            },
            {
                "position": "03",
                "elementId": "365",
                "name": "Communication Number Qualifier",
                "requirement": "C",
                "repeat": 1,
                "notes": [
                    "P0304"
                ]
            },
            {
                "position": "04",
                "elementId": "364",
                "name": "Communication Number",
                "requirement": "C",
                "repeat": 1
            },
            {
                "position": "05",
                "elementId": "365",
                "name": "Communication Number Qualifier",
                "requirement": "C",
                "repeat": 1,
                "notes": [
                    "P0506"
                ]
            },
            {
                "position": "06",
                "elementId": "364",
                "name": "Communication Number",
                "requirement": "C",
                "repeat": 1
            },
            {
                "position": "07",
                "elementId": "365",
                "name": "Communication Number Qualifier",
                "requirement": "C",
                "repeat": 1,
                "notes": [
                    "P0708"
                ]
            },
            {
                "position": "08",
                "elementId": "364",
                "name": "Communication Number",
                "requirement": "C",
                "repeat": 1
            },
            {
                "position": "09",
                "elementId": "443",
                "name": "Contact Inquiry Reference",
                "requirement": "O",
                "repeat": 1
            }
        ]
    },
    "PLB": {
        "name": "Provider Level Adjustment",
        "purpose": "To convey provider level adjustment information for debit or credit transactions such as, accelerated payments, cost report settlements for a fiscal year and timeliness report penalties unrelated to a specific claim or service",
        "elements": [
            {
                "position": "01",
                "elementId": "127",
                "name": "Reference Identification",
                "requirement": "M",
                "repeat": 1,
                "notes": [
                    "PLB01 is the provider number assigned by the payer."
                ]
            },
            {
                "position": "02",
                "elementId": "373",
                "name": "Date",
                "requirement": "M",
                "repeat": 1,
                "notes": [
                    "PLB02 is the last day of the provider's fiscal year."
                ]
            },
            {
                "position": "03",
                "compositeId": "C042",
                "name": "Adjustment Identifier",
                "requirement": "M",
                "repeat": 1,
                "notes": [
                    "PLB03 is the adjustment information as defined by the payer."
                ],
                "components": [
                    {
                        "position": "01",
                        "elementId": "426",
                        "name": "Adjustment Reason Code",
                        "requirement": "M",
                        "repeat": 1
                    },
                    {
                        "position": "02",
                        "elementId": "127",
                        "name": "Reference Identification",
                        "requirement": "O",
                        "repeat": 1
                    }
                ]
            },
            {
                "position": "04",
                "elementId": "782",
                "name": "Monetary Amount",
                "requirement": "M",
                "repeat": 1,
                "notes": [
                    "PLB04 is the adjustment amount."
                ]
            },
            {
                "position": "05",
                "compositeId": "C042",
                "name": "Adjustment Identifier",
                "requirement": "C",
                "repeat": 1,
                "notes": [
                    "P0506",
                    "PLB05 is the adjustment information as defined by the payer."
                ],
                "components": [
                    {
                        "position": "01",
                        "elementId": "426",
                        "name": "Adjustment Reason Code",
                        "requirement": "M",
                        "repeat": 1
                    },
                    {
                        "position": "02",
                        "elementId": "127",
                        "name": "Reference Identification",
                        "requirement": "O",
                        "repeat": 1
                    }
                ]
            },
            {
                "position": "06",
                "elementId": "782",
                "name": "Monetary Amount",
                "requirement": "C",
                "repeat": 1,
                "notes": [
                    "PLB06 is the adjustment amount."
                ]
            },
            {
                "position": "07",
                "compositeId": "C042",
                "name": "Adjustment Identifier",
                "requirement": "C",
                "repeat": 1,
                "notes": [
                    "P0708",
                    "PLB07 is adjustment information as defined by the payer."
                ],
                "components": [
                    {
                        "position": "01",
                        "elementId": "426",
                        "name": "Adjustment Reason Code",
                        "requirement": "M",
                        "repeat": 1
                    },
                    {
                        "position": "02",
                        "elementId": "127",
                        "name": "Reference Identification",
                        "requirement": "O",
                        "repeat": 1
                    }
                ]
            },
            {
                "position": "08",
                "elementId": "782",
                "name": "Monetary Amount",
                "requirement": "C",
                "repeat": 1,
                "notes": [
                    "PLB08 is the adjustment amount."
                ]
            },
            {
                "position": "09",
                "compositeId": "C042",
                "name": "Adjustment Identifier",
                "requirement": "C",
                "repeat": 1,
                "notes": [
                    "P0910",
                    "PLB09 is adjustment information as defined by the payer."
                ],
                "components": [
                    {
                        "position": "01",
                        "elementId": "426",
                        "name": "Adjustment Reason Code",
                        "requirement": "M",
                        "repeat": 1
                    },
                    {
                        "position": "02",
                        "elementId": "127",
                        "name": "Reference Identification",
                        "requirement": "O",
                        "repeat": 1
                    }
                ]
            },
            {
                "position": "10",
                "elementId": "782",
                "name": "Monetary Amount",
                "requirement": "C",
                "repeat": 1,
                "notes": [
                    "PLB10 is the adjustment amount."
                ]
            },
            {
                "position": "11",
                "compositeId": "C042",
                "name": "Adjustment Identifier",
                "requirement": "C",
                "repeat": 1,
                "notes": [
                    "P1112",
                    "PLB11 is adjustment information as defined by the payer."
                ],
                "components": [
                    {
                        "position": "01",
                        "elementId": "426",
                        "name": "Adjustment Reason Code",
                        "requirement": "M",
                        "repeat": 1
                    },
                    {
                        "position": "02",
                        "elementId": "127",
                        "name": "Reference Identification",
                        "requirement": "O",
                        "repeat": 1
                    }
                ]
            },
            {
                "position": "12",
                "elementId": "782",
                "name": "Monetary Amount",
                "requirement": "C",
                "repeat": 1,
                "notes": [
                    "PLB12 is the adjustment amount."
                ]
            },
            {
                "position": "13",
                "compositeId": "C042",
                "name": "Adjustment Identifier",
                "requirement": "C",
                "repeat": 1,
                "notes": [
                    "P1314",
                    "PLB13 is adjustment information as defined by the payer."
                ],
                "components": [
                    {
                        "position": "01",
                        "elementId": "426",
                        "name": "Adjustment Reason Code",
                        "requirement": "M",
                        "repeat": 1
                    },
                    {
                        "position": "02",
                        "elementId": "127",
                        "name": "Reference Identification",
                        "requirement": "O",
                        "repeat": 1
                    }
                ]
            },
            {
                "position": "14",
                "elementId": "782",
                "name": "Monetary Amount",
                "requirement": "C",
                "repeat": 1,
                "notes": [
                    "PLB14 is the adjustment amount."
                ]
            }
        ]
    },
    "PRV": {
        "name": "Provider Information",
        "purpose": "To specify the identifying characteristics of a provider",
        "elements": [
            {
                "position": "01",
                "elementId": "1221",
                "name": "Provider Code",
                "requirement": "M",
                "repeat": 1
            },
            {
                "position": "02",
                "elementId": "128",
                "name": "Reference Identification Qualifier",
                "requirement": "C",
                "repeat": 1,
                "notes": [
                    "P0203"
                ]
            },
            {
                "position": "03",
                "elementId": "127",
                "name": "Reference Identification",
                "requirement": "C",
                "repeat": 1
            },
            {
                "position": "04",
                "elementId": "156",
                "name": "State or Province Code",
                "requirement": "O",
                "repeat": 1
            },
            {
                "position": "05",
                "compositeId": "C035",
                "name": "Provider Specialty Information",
                "requirement": "O",
                "repeat": 1,
                "components": [
                    {
                        "position": "01",
                        "elementId": "1222",
                        "name": "Provider Specialty Code",
                        "requirement": "M",
                        "repeat": 1
                    },
                    {
                        "position": "02",
                        "elementId": "559",
                        "name": "Agency Qualifier Code",
                        "requirement": "O",
                        "repeat": 1,
                        "notes": [
                            "C035-02 qualifies C035-01."
                        ]
                    },
                    {
                        "position": "03",
                        "elementId": "1073",
                        "name": "Yes/No Condition or Response Code",
                        "requirement": "O",
                        "repeat": 1,
                        "notes": [
                            "C035-03 is the provider specialty certification indicator. A \"Y\" value indicates the provider is certified in the specialty indicated. An \"N\" value indicates the provider is not certified in the specialty indicated. A \"U\" value indicates that it is unknown whether the provider is certified in the specialty indicated."
                        ]
                    }
                ]
            },
            {
                "position": "06",
                "elementId": "1223",
                "name": "Provider Organization Code",
                "requirement": "O",
                "repeat": 1
            }
        ]
    },
    "QTY": {
        "name": "Quantity Information",
        "purpose": "To specify quantity information",
        "elements": [
            {
                "position": "01",
                "elementId": "673",
                "name": "Quantity Qualifier",
                "requirement": "M",
                "repeat": 1
            },
            {
                "position": "02",
                "elementId": "380",
                "name": "Quantity",
                "requirement": "C",
                "repeat": 1,
                "notes": [
                    "R0204",
                    "E0204"
                ]
            },
            {
                "position": "03",
                "compositeId": "C001",
                "name": "Composite Unit of Measure",
                "requirement": "O",
                "repeat": 1,
                "components": [
                    {
                        "position": "01",
                        "elementId": "355",
                        "name": "Unit or Basis for Measurement Code",
                        "requirement": "M",
                        "repeat": 1
                    },
                    {
                        "position": "02",
                        "elementId": "1018",
                        "name": "Exponent",
                        "requirement": "O",
                        "repeat": 1,
                        "notes": [
                            "If C001-02 is not used, its value is to be interpreted as 1."
                        ]
                    },
                    {
                        "position": "03",
                        "elementId": "649",
                        "name": "Multiplier",
                        "requirement": "O",
                        "repeat": 1,
                        "notes": [
                            "If C001-03 is not used, its value is to be interpreted as 1."
                        ]
                    },
                    {
                        "position": "04",
                        "elementId": "355",
                        "name": "Unit or Basis for Measurement Code",
                        "requirement": "O",
                        "repeat": 1
                    },
                    {
                        "position": "05",
                        "elementId": "1018",
                        "name": "Exponent",
                        "requirement": "O",
                        "repeat": 1,
                        "notes": [
                            "If C001-05 is not used, its value is to be interpreted as 1."
                        ]
                    },
                    {
                        "position": "06",
                        "elementId": "649",
                        "name": "Multiplier",
                        "requirement": "O",
                        "repeat": 1,
                        "notes": [
                            "If C001-06 is not used, its value is to be interpreted as 1."
                        ]
                    },
                    {
                        "position": "07",
                        "elementId": "355",
                        "name": "Unit or Basis for Measurement Code",
                        "requirement": "O",
                        "repeat": 1
                    },
                    {
                        "position": "08",
                        "elementId": "1018",
                        "name": "Exponent",
                        "requirement": "O",
                        "repeat": 1,
                        "notes": [
                            "If C001-08 is not used, its value is to be interpreted as 1."
                        ]
                    },
                    {
                        "position": "09",
                        "elementId": "649",
                        "name": "Multiplier",
                        "requirement": "O",
                        "repeat": 1,
                        "notes": [
                            "If C001-09 is not used, its value is to be interpreted as 1."
                        ]
                    },
                    {
                        "position": "10",
                        "elementId": "355",
                        "name": "Unit or Basis for Measurement Code",
                        "requirement": "O",
                        "repeat": 1
                    },
                    {
                        "position": "11",
                        "elementId": "1018",
                        "name": "Exponent",
                        "requirement": "O",
                        "repeat": 1,
                        "notes": [
                            "If C001-11 is not used, its value is to be interpreted as 1."
                        ]
                    },
                    {
                        "position": "12",
                        "elementId": "649",
                        "name": "Multiplier",
                        "requirement": "O",
                        "repeat": 1,
                        "notes": [
                            "If C001-12 is not used, its value is to be interpreted as 1."
                        ]
                    },
                    {
                        "position": "13",
                        "elementId": "355",
                        "name": "Unit or Basis for Measurement Code",
                        "requirement": "O",
                        "repeat": 1
                    },
                    {
                        "position": "14",
                        "elementId": "1018",
                        "name": "Exponent",
                        "requirement": "O",
                        "repeat": 1,
                        "notes": [
                            "If C001-14 is not used, its value is to be interpreted as 1."
                        ]
                    },
                    {
                        "position": "15",
                        "elementId": "649",
                        "name": "Multiplier",
                        "requirement": "O",
                        "repeat": 1,
                        "notes": [
                            "If C001-15 is not used, its value is to be interpreted as 1."
                        ]
                    }
                ]
            },
            {
                "position": "04",
                "elementId": "61",
                "name": "Free-form Information",
                "requirement": "C",
                "repeat": 1,
                "notes": [
                    "QTY04 is used when the quantity is non-numeric."
                ]
            }
        ]
    },
    "RDM": {
        "name": "Remittance Delivery Method",
        "purpose": "To identify remittance delivery when remittance is separate from payment",
        "elements": [
            {
                "position": "01",
                "elementId": "756",
                "name": "Report Transmission Code",
                "requirement": "M",
                "repeat": 1
            },
            {
                "position": "02",
                "elementId": "93",
                "name": "Name",
                "requirement": "O",
                "repeat": 1,
                "notes": [
                    "RDM02 is used to contain the name of a third party processor if needed, who would be the first recipient of the remittance."
                ]
            },
            {
                "position": "03",
                "elementId": "364",
                "name": "Communication Number",
                "requirement": "O",
                "repeat": 1,
                "notes": [
                    "RDM03 contains the operative communication number for the delivery method specified in RDM01 (i.e. fax phone number and mail address)."
                ]
            },
            {
                "position": "04",
                "compositeId": "C040",
                "name": "Reference Identifier",
                "requirement": "O",
                "repeat": 1,
                "notes": [
                    "RDM04 and RDM05 allow for additional room to convey further routing information beyond what is given in RDM03."
                ],
                "components": [
                    {
                        "position": "01",
                        "elementId": "128",
                        "name": "Reference Identification Qualifier",
                        "requirement": "M",
                        "repeat": 1
                    },
                    {
                        "position": "02",
                        "elementId": "127",
                        "name": "Reference Identification",
                        "requirement": "M",
                        "repeat": 1
                    },
                    {
                        "position": "03",
                        "elementId": "128",
                        "name": "Reference Identification Qualifier",
                        "requirement": "C",
                        "repeat": 1,
                        "notes": [
                            "P0304"
                        ]
                    },
                    {
                        "position": "04",
                        "elementId": "127",
                        "name": "Reference Identification",
                        "requirement": "C",
                        "repeat": 1
                    },
                    {
                        "position": "05",
                        "elementId": "128",
                        "name": "Reference Identification Qualifier",
                        "requirement": "C",
                        "repeat": 1,
                        "notes": [
                            "P0506"
                        ]
                    },
                    {
                        "position": "06",
                        "elementId": "127",
                        "name": "Reference Identification",
                        "requirement": "C",
                        "repeat": 1
                    }
                ]
            },
            {
                "position": "05",
                "compositeId": "C040",
                "name": "Reference Identifier",
                "requirement": "O",
                "repeat": 1,
                "components": [
                    {
                        "position": "01",
                        "elementId": "128",
                        "name": "Reference Identification Qualifier",
                        "requirement": "M",
                        "repeat": 1
                    },
                    {
                        "position": "02",
                        "elementId": "127",
                        "name": "Reference Identification",
                        "requirement": "M",
                        "repeat": 1
                    },
                    {
                        "position": "03",
                        "elementId": "128",
                        "name": "Reference Identification Qualifier",
                        "requirement": "C",
                        "repeat": 1,
                        "notes": [
                            "P0304"
                        ]
                    },
                    {
                        "position": "04",
                        "elementId": "127",
                        "name": "Reference Identification",
                        "requirement": "C",
                        "repeat": 1
                    },
                    {
                        "position": "05",
                        "elementId": "128",
                        "name": "Reference Identification Qualifier",
                        "requirement": "C",
                        "repeat": 1,
                        "notes": [
                            "P0506"
                        ]
                    },
                    {
                        "position": "06",
                        "elementId": "127",
                        "name": "Reference Identification",
                        "requirement": "C",
                        "repeat": 1
                    }
                ]
            }
        ]
    },
    "REF": {
        "name": "Reference Information",
        "purpose": "To specify identifying information",
        "elements": [
            {
                "position": "01",
                "elementId": "128",
                "name": "Reference Identification Qualifier",
                "requirement": "M",
                "repeat": 1
            },
            {
                "position": "02",
                "elementId": "127",
                "name": "Reference Identification",
                "requirement": "C",
                "repeat": 1,
                "notes": [
                    "R0203"
                ]
            },
            {
                "position": "03",
                "elementId": "352",
                "name": "Description",
                "requirement": "C",
                "repeat": 1
            },
            {
                "position": "04",
                "compositeId": "C040",
                "name": "Reference Identifier",
                "requirement": "O",
                "repeat": 1,
                "notes": [
                    "REF04 contains data relating to the value cited in REF02."
                ],
                "components": [
                    {
                        "position": "01",
                        "elementId": "128",
                        "name": "Reference Identification Qualifier",
                        "requirement": "M",
                        "repeat": 1
                    },
                    {
                        "position": "02",
                        "elementId": "127",
                        "name": "Reference Identification",
                        "requirement": "M",
                        "repeat": 1
                    },
                    {
                        "position": "03",
                        "elementId": "128",
                        "name": "Reference Identification Qualifier",
                        "requirement": "C",
                        "repeat": 1,
                        "notes": [
                            "P0304"
                        ]
                    },
                    {
                        "position": "04",
                        "elementId": "127",
                        "name": "Reference Identification",
                        "requirement": "C",
                        "repeat": 1
                    },
                    {
                        "position": "05",
                        "elementId": "128",
                        "name": "Reference Identification Qualifier",
                        "requirement": "C",
                        "repeat": 1,
                        "notes": [
                            "P0506"
                        ]
                    },
                    {
                        "position": "06",
                        "elementId": "127",
                        "name": "Reference Identification",
                        "requirement": "C",
                        "repeat": 1
                    }
                ]
            }
        ]
    },
    "SBR": {
        "name": "Subscriber Information",
        "purpose": "To record information specific to the primary insured and the insurance carrier for that insured",
        "elements": [
            {
                "position": "01",
                "elementId": "1138",
                "name": "Payer Responsibility Sequence Number Code",
                "requirement": "M",
                "repeat": 1
            },
            {
                "position": "02",
                "elementId": "1069",
                "name": "Individual Relationship Code",
                "requirement": "O",
                "repeat": 1,
                "notes": [
                    "SBR02 specifies the relationship to the person insured."
                ]
            },
            {
                "position": "03",
                "elementId": "127",
                "name": "Reference Identification",
                "requirement": "O",
                "repeat": 1,
                "notes": [
                    "SBR03 is policy or group number."
                ]
            },
            {
                "position": "04",
                "elementId": "93",
                "name": "Name",
                "requirement": "O",
                "repeat": 1,
                "notes": [
                    "SBR04 is plan name."
                ]
            },
            {
                "position": "05",
                "elementId": "1336",
                "name": "Insurance Type Code",
                "requirement": "O",
                "repeat": 1
            },
            {
                "position": "06",
                "elementId": "1143",
                "name": "Coordination of Benefits Code",
                "requirement": "O",
                "repeat": 1
            },
            {
                "position": "07",
                "elementId": "1073",
                "name": "Yes/No Condition or Response Code",
                "requirement": "O",
                "repeat": 1,
                "notes": [
                    "SBR07 is destination payer code. A \"Y\" value indicates the payer is the destination payer; an \"N\" value indicates the payer is not the destination payer."
                ]
            },
            {
                "position": "08",
                "elementId": "584",
                "name": "Employment Status Code",
                "requirement": "O",
                "repeat": 1
            },
            {
                "position": "09",
                "elementId": "1032",
                "name": "Claim Filing Indicator Code",
                "requirement": "O",
                "repeat": 1
            }
        ]
    },
    "SE": {
        "name": "Transaction Set Trailer",
        "purpose": "To indicate the end of the transaction set and provide the count of the transmitted segments (including the beginning (ST) and ending (SE) segments)",
        "elements": [
            {
                "position": "01",
                "elementId": "96",
                "name": "Number of Included Segments",
                "requirement": "M",
                "repeat": 1
            },
            {
                "position": "02",
                "elementId": "329",
                "name": "Transaction Set Control Number",
                "requirement": "M",
                "repeat": 1
            }
        ]
    },
    "ST": {
        "name": "Transaction Set Header",
        "purpose": "To indicate the start of a transaction set and to assign a control number",
        "elements": [
            {
                "position": "01",
                "elementId": "143",
                "name": "Transaction Set Identifier Code",
                "requirement": "M",
                "repeat": 1,
                "notes": [
                    "The transaction set identifier (ST01) is used by the translation routines of the interchange partners to select the appropriate transaction set definition (e.g., 810 selects the Invoice Transaction Set)."
                ]
            },
            {
                "position": "02",
                "elementId": "329",
                "name": "Transaction Set Control Number",
                "requirement": "M",
                "repeat": 1
            },
            {
                "position": "03",
                "elementId": "1705",
                "name": "Implementation Convention Reference",
                "requirement": "O",
                "repeat": 1,
                "notes": [
                    "The implementation convention reference (ST03) is used by the translation routines of the interchange partners to select the appropriate implementation convention to match the transaction set definition. When used, this implementation convention reference takes precedence over the implementation reference specified in the GS08."
                ]
            }
        ]
    },
    "STC": {
        "name": "Status Information",
        "purpose": "To report the status, required action, and paid information of a claim or service line",
        "elements": [
            {
                "position": "01",
                "compositeId": "C043",
                "name": "Health Care Claim Status",
                "requirement": "M",
                "repeat": 1,
                "components": [
                    {
                        "position": "01",
                        "elementId": "1271",
                        "name": "Industry Code",
                        "requirement": "M",
                        "repeat": 1,
                        "notes": [
                            "C043-01 is used to specify the logical groupings of Health Care Claim Status Codes (See Code Source 507)."
                        ]
                    },
                    {
                        "position": "02",
                        "elementId": "1271",
                        "name": "Industry Code",
                        "requirement": "M",
                        "repeat": 1,
                        "notes": [
                            "C043-02 is used to identify the status of an entire claim or a serviceline.\nCode Source 508 is referenced unless qualified by C043-04."
                        ]
                    },
                    {
                        "position": "03",
                        "elementId": "98",
                        "name": "Entity Identifier Code",
                        "requirement": "O",
                        "repeat": 1,
                        "notes": [
                            "C043-03 identifies the entity associated with the Health Care Claim Status Code."
                        ]
                    },
                    {
                        "position": "04",
                        "elementId": "1270",
                        "name": "Code List Qualifier Code",
                        "requirement": "O",
                        "repeat": 1,
                        "notes": [
                            "C043-04 is used to identify the Code Source referenced in C043-02."
                        ]
                    }
                ]
            },
            {
                "position": "02",
                "elementId": "373",
                "name": "Date",
                "requirement": "O",
                "repeat": 1,
                "notes": [
                    "STC02 is the effective date of the status information."
                ]
            },
            {
                "position": "03",
                "elementId": "306",
                "name": "Action Code",
                "requirement": "O",
                "repeat": 1
            },
            {
                "position": "04",
                "elementId": "782",
                "name": "Monetary Amount",
                "requirement": "O",
                "repeat": 1,
                "notes": [
                    "STC04 is the amount of original submitted charges."
                ]
            },
            {
                "position": "05",
                "elementId": "782",
                "name": "Monetary Amount",
                "requirement": "O",
                "repeat": 1,
                "notes": [
                    "STC05 is the amount paid."
                ]
            },
            {
                "position": "06",
                "elementId": "373",
                "name": "Date",
                "requirement": "O",
                "repeat": 1,
                "notes": [
                    "STC06 is the paid date."
                ]
            },
            {
                "position": "07",
                "elementId": "591",
                "name": "Payment Method Code",
                "requirement": "O",
                "repeat": 1
            },
            {
                "position": "08",
                "elementId": "373",
                "name": "Date",
                "requirement": "O",
                "repeat": 1,
                "notes": [
                    "STC08 is the check issue date."
                ]
            },
            {
                "position": "09",
                "elementId": "429",
                "name": "Check Number",
                "requirement": "O",
                "repeat": 1
            },
            {
                "position": "10",
                "compositeId": "C043",
                "name": "Health Care Claim Status",
                "requirement": "O",
                "repeat": 1,
                "components": [
                    {
                        "position": "01",
                        "elementId": "1271",
                        "name": "Industry Code",
                        "requirement": "M",
                        "repeat": 1,
                        "notes": [
                            "C043-01 is used to specify the logical groupings of Health Care Claim Status Codes (See Code Source 507)."
                        ]
                    },
                    {
                        "position": "02",
                        "elementId": "1271",
                        "name": "Industry Code",
                        "requirement": "M",
                        "repeat": 1,
                        "notes": [
                            "C043-02 is used to identify the status of an entire claim or a serviceline.\nCode Source 508 is referenced unless qualified by C043-04."
                        ]
                    },
                    {
                        "position": "03",
                        "elementId": "98",
                        "name": "Entity Identifier Code",
                        "requirement": "O",
                        "repeat": 1,
                        "notes": [
                            "C043-03 identifies the entity associated with the Health Care Claim Status Code."
                        ]
                    },
                    {
                        "position": "04",
                        "elementId": "1270",
                        "name": "Code List Qualifier Code",
                        "requirement": "O",
                        "repeat": 1,
                        "notes": [
                            "C043-04 is used to identify the Code Source referenced in C043-02."
                        ]
                    }
                ]
            },
            {
                "position": "11",
                "compositeId": "C043",
                "name": "Health Care Claim Status",
                "requirement": "O",
                "repeat": 1,
                "components": [
                    {
                        "position": "01",
                        "elementId": "1271",
                        "name": "Industry Code",
                        "requirement": "M",
                        "repeat": 1,
                        "notes": [
                            "C043-01 is used to specify the logical groupings of Health Care Claim Status Codes (See Code Source 507)."
                        ]
                    },
                    {
                        "position": "02",
                        "elementId": "1271",
                        "name": "Industry Code",
                        "requirement": "M",
                        "repeat": 1,
                        "notes": [
                            "C043-02 is used to identify the status of an entire claim or a serviceline.\nCode Source 508 is referenced unless qualified by C043-04."
                        ]
                    },
                    {
                        "position": "03",
                        "elementId": "98",
                        "name": "Entity Identifier Code",
                        "requirement": "O",
                        "repeat": 1,
                        "notes": [
                            "C043-03 identifies the entity associated with the Health Care Claim Status Code."
                        ]
                    },
                    {
                        "position": "04",
                        "elementId": "1270",
                        "name": "Code List Qualifier Code",
                        "requirement": "O",
                        "repeat": 1,
                        "notes": [
                            "C043-04 is used to identify the Code Source referenced in C043-02."
                        ]
                    }
                ]
            },
            {
                "position": "12",
                "elementId": "933",
                "name": "Free-form Message Text",
                "requirement": "O",
                "repeat": 1,
                "notes": [
                    "STC12 allows additional free-form status information."
                ]
            }
        ]
    },
    "SV1": {
        "name": "Professional Service",
        "purpose": "To specify the service line item detail for a health care professional",
        "elements": [
            {
                "position": "01",
                "compositeId": "C003",
                "name": "Composite Medical Procedure Identifier",
                "requirement": "M",
                "repeat": 1,
                "components": [
                    {
                        "position": "01",
                        "elementId": "235",
                        "name": "Product/Service ID Qualifier",
                        "requirement": "M",
                        "repeat": 1,
                        "notes": [
                            "C003-01 qualifies C003-02 and C003-08."
                        ]
                    },
                    {
                        "position": "02",
                        "elementId": "234",
                        "name": "Product/Service ID",
                        "requirement": "M",
                        "repeat": 1,
                        "notes": [
                            "If C003-08 is used, then C003-02 represents the beginning value in the range in which the code occurs."
                        ]
                    },
                    {
                        "position": "03",
                        "elementId": "1339",
                        "name": "Procedure Modifier",
                        "requirement": "O",
                        "repeat": 1,
                        "notes": [
                            "C003-03 modifies the value in C003-02 and C003-08."
                        ]
                    },
                    {
                        "position": "04",
                        "elementId": "1339",
                        "name": "Procedure Modifier",
                        "requirement": "O",
                        "repeat": 1,
                        "notes": [
                            "C003-04 modifies the value in C003-02 and C003-08."
                        ]
                    },
                    {
                        "position": "05",
                        "elementId": "1339",
                        "name": "Procedure Modifier",
                        "requirement": "O",
                        "repeat": 1,
                        "notes": [
                            "C003-05 modifies the value in C003-02 and C003-08."
                        ]
                    },
                    {
                        "position": "06",
                        "elementId": "1339",
                        "name": "Procedure Modifier",
                        "requirement": "O",
                        "repeat": 1,
                        "notes": [
                            "C003-06 modifies the value in C003-02 and C003-08."
                        ]
                    },
                    {
                        "position": "07",
                        "elementId": "352",
                        "name": "Description",
                        "requirement": "O",
                        "repeat": 1,
                        "notes": [
                            "C003-07 is the description of the procedure identified in C003-02."
                        ]
                    },
                    {
                        "position": "08",
                        "elementId": "234",
                        "name": "Product/Service ID",
                        "requirement": "O",
                        "repeat": 1,
                        "notes": [
                            "C003-08 represents the ending value in the range in which the code occurs."
                        ]
                    }
                ]
            },
            {
                "position": "02",
                "elementId": "782",
                "name": "Monetary Amount",
                "requirement": "O",
                "repeat": 1,
                "notes": [
                    "SV102 is the submitted service line item amount."
                ]
            },
            {
                "position": "03",
                "elementId": "355",
                "name": "Unit or Basis for Measurement Code",
                "requirement": "C",
                "repeat": 1,
                "notes": [
                    "P0304"
                ]
            },
            {
                "position": "04",
                "elementId": "380",
                "name": "Quantity",
                "requirement": "C",
                "repeat": 1
            },
            {
                "position": "05",
                "elementId": "1331",
                "name": "Facility Code Value",
                "requirement": "O",
                "repeat": 1,
                "notes": [
                    "SV105 is the place of service."
                ]
            },
            {
                "position": "06",
                "elementId": "1365",
                "name": "Service Type Code",
                "requirement": "O",
                "repeat": 1
            },
            {
                "position": "07",
                "compositeId": "C004",
                "name": "Composite Diagnosis Code Pointer",
                "requirement": "O",
                "repeat": 1,
                "components": [
                    {
                        "position": "01",
                        "elementId": "1328",
                        "name": "Diagnosis Code Pointer",
                        "requirement": "M",
                        "repeat": 1,
                        "notes": [
                            "C004-01 identifies the primary diagnosis code for this service line."
                        ]
                    },
                    {
                        "position": "02",
                        "elementId": "1328",
                        "name": "Diagnosis Code Pointer",
                        "requirement": "O",
                        "repeat": 1,
                        "notes": [
                            "C004-02 identifies the second diagnosis code for this service line."
                        ]
                    },
                    {
                        "position": "03",
                        "elementId": "1328",
                        "name": "Diagnosis Code Pointer",
                        "requirement": "O",
                        "repeat": 1,
                        "notes": [
                            "C004-03 identifies the third diagnosis code for this service line."
                        ]
                    },
                    {
                        "position": "04",
                        "elementId": "1328",
                        "name": "Diagnosis Code Pointer",
                        "requirement": "O",
                        "repeat": 1,
                        "notes": [
                            "C004-04 identifies the fourth diagnosis code for this service line."
                        ]
                    }
                ]
            },
            {
                "position": "08",
                "elementId": "782",
                "name": "Monetary Amount",
                "requirement": "O",
                "repeat": 1,
                "notes": [
                    "SV108 is the independent lab charges."
                ]
            },
            {
                "position": "09",
                "elementId": "1073",
                "name": "Yes/No Condition or Response Code",
                "requirement": "O",
                "repeat": 1,
                "notes": [
                    "SV109 is the emergency-related indicator; a \"Y\" value indicates service provided was emergency related; an \"N\" value indicates service provided was not emergency related."
                ]
            },
            {
                "position": "10",
                "elementId": "1340",
                "name": "Multiple Procedure Code",
                "requirement": "O",
                "repeat": 1
            },
            {
                "position": "11",
                "elementId": "1073",
                "name": "Yes/No Condition or Response Code",
                "requirement": "O",
                "repeat": 1,
                "notes": [
                    "SV111 is early and periodic screen for diagnosis and treatment of children (EPSDT) involvement; a \"Y\" value indicates EPSDT involvement; an \"N\" value indicates no EPSDT involvement."
                ]
            },
            {
                "position": "12",
                "elementId": "1073",
                "name": "Yes/No Condition or Response Code",
                "requirement": "O",
                "repeat": 1,
                "notes": [
                    "SV112 is the family planning involvement indicator. A \"Y\" value indicates family planning services involvement; an \"N\" value indicates no family planning services involvement."
                ]
            },
            {
                "position": "13",
                "elementId": "1364",
                "name": "Review Code",
                "requirement": "O",
                "repeat": 1,
                "notes": [
                    "If SV113 is equal to \"L\" or \"N\", then SV114 is required."
                ]
            },
            {
                "position": "14",
                "elementId": "1341",
                "name": "National or Local Assigned Review Value",
                "requirement": "O",
                "repeat": 1
            },
            {
                "position": "15",
                "elementId": "1327",
                "name": "Copay Status Code",
                "requirement": "O",
                "repeat": 1
            },
            {
                "position": "16",
                "elementId": "1334",
                "name": "Health Care Professional Shortage Area Code",
                "requirement": "O",
                "repeat": 1
            },
            {
                "position": "17",
                "elementId": "127",
                "name": "Reference Identification",
                "requirement": "O",
                "repeat": 1,
                "notes": [
                    "SV117 is the health care manpower shortage area (HMSA) facility identification."
                ]
            },
            {
                "position": "18",
                "elementId": "116",
                "name": "Postal Code",
                "requirement": "O",
                "repeat": 1,
                "notes": [
                    "SV118 is the health care manpower shortage area (HMSA) zip code."
                ]
            },
            {
                "position": "19",
                "elementId": "782",
                "name": "Monetary Amount",
                "requirement": "O",
                "repeat": 1,
                "notes": [
                    "SV119 is a non-covered service amount."
                ]
            },
            {
                "position": "20",
                "elementId": "1337",
                "name": "Level of Care Code",
                "requirement": "O",
                "repeat": 1
            },
            {
                "position": "21",
                "elementId": "1360",
                "name": "Provider Agreement Code",
                "requirement": "O",
                "repeat": 1
            }
        ]
    },
    "SVC": {
        "name": "Service Information",
        "purpose": "To supply payment and control information to a provider for a particular service",
        "elements": [
            {
                "position": "01",
                "compositeId": "C003",
                "name": "Composite Medical Procedure Identifier",
                "requirement": "M",
                "repeat": 1,
                "notes": [
                    "SVC01 is the medical procedure upon which adjudication is based.",
                    "For Medicare Part A claims, SVC01 would be the Health Care Financing Administration (HCFA) Common Procedural Coding System (HCPCS) Code (see code source 130) and SVC04 would be the Revenue Code (see code source 132)."
                ],
                "components": [
                    {
                        "position": "01",
                        "elementId": "235",
                        "name": "Product/Service ID Qualifier",
                        "requirement": "M",
                        "repeat": 1,
                        "notes": [
                            "C003-01 qualifies C003-02 and C003-08."
                        ]
                    },
                    {
                        "position": "02",
                        "elementId": "234",
                        "name": "Product/Service ID",
                        "requirement": "M",
                        "repeat": 1,
                        "notes": [
                            "If C003-08 is used, then C003-02 represents the beginning value in the range in which the code occurs."
                        ]
                    },
                    {
                        "position": "03",
                        "elementId": "1339",
                        "name": "Procedure Modifier",
                        "requirement": "O",
                        "repeat": 1,
                        "notes": [
                            "C003-03 modifies the value in C003-02 and C003-08."
                        ]
                    },
                    {
                        "position": "04",
                        "elementId": "1339",
                        "name": "Procedure Modifier",
                        "requirement": "O",
                        "repeat": 1,
                        "notes": [
                            "C003-04 modifies the value in C003-02 and C003-08."
                        ]
                    },
                    {
                        "position": "05",
                        "elementId": "1339",
                        "name": "Procedure Modifier",
                        "requirement": "O",
                        "repeat": 1,
                        "notes": [
                            "C003-05 modifies the value in C003-02 and C003-08."
                        ]
                    },
                    {
                        "position": "06",
                        "elementId": "1339",
                        "name": "Procedure Modifier",
                        "requirement": "O",
                        "repeat": 1,
                        "notes": [
                            "C003-06 modifies the value in C003-02 and C003-08."
                        ]
                    },
                    {
                        "position": "07",
                        "elementId": "352",
                        "name": "Description",
                        "requirement": "O",
                        "repeat": 1,
                        "notes": [
                            "C003-07 is the description of the procedure identified in C003-02."
                        ]
                    },
                    {
                        "position": "08",
                        "elementId": "234",
                        "name": "Product/Service ID",
                        "requirement": "O",
                        "repeat": 1,
                        "notes": [
                            "C003-08 represents the ending value in the range in which the code occurs."
                        ]
                    }
                ]
            },
            {
                "position": "02",
                "elementId": "782",
                "name": "Monetary Amount",
                "requirement": "M",
                "repeat": 1,
                "notes": [
                    "SVC02 is the submitted service charge."
                ]
            },
            {
                "position": "03",
                "elementId": "782",
                "name": "Monetary Amount",
                "requirement": "O",
                "repeat": 1,
                "notes": [
                    "SVC03 is the amount paid this service."
                ]
            },
            {
                "position": "04",
                "elementId": "234",
                "name": "Product/Service ID",
                "requirement": "O",
                "repeat": 1,
                "notes": [
                    "SVC04 is the National Uniform Billing Committee Revenue Code."
                ]
            },
            {
                "position": "05",
                "elementId": "380",
                "name": "Quantity",
                "requirement": "O",
                "repeat": 1,
                "notes": [
                    "SVC05 is the paid units of service."
                ]
            },
            {
                "position": "06",
                "compositeId": "C003",
                "name": "Composite Medical Procedure Identifier",
                "requirement": "O",
                "repeat": 1,
                "notes": [
                    "SVC06 is the original submitted medical procedure."
                ],
                "components": [
                    {
                        "position": "01",
                        "elementId": "235",
                        "name": "Product/Service ID Qualifier",
                        "requirement": "M",
                        "repeat": 1,
                        "notes": [
                            "C003-01 qualifies C003-02 and C003-08."
                        ]
                    },
                    {
                        "position": "02",
                        "elementId": "234",
                        "name": "Product/Service ID",
                        "requirement": "M",
                        "repeat": 1,
                        "notes": [
                            "If C003-08 is used, then C003-02 represents the beginning value in the range in which the code occurs."
                        ]
                    },
                    {
                        "position": "03",
                        "elementId": "1339",
                        "name": "Procedure Modifier",
                        "requirement": "O",
                        "repeat": 1,
                        "notes": [
                            "C003-03 modifies the value in C003-02 and C003-08."
                        ]
                    },
                    {
                        "position": "04",
                        "elementId": "1339",
                        "name": "Procedure Modifier",
                        "requirement": "O",
                        "repeat": 1,
                        "notes": [
                            "C003-04 modifies the value in C003-02 and C003-08."
                        ]
                    },
                    {
                        "position": "05",
                        "elementId": "1339",
                        "name": "Procedure Modifier",
                        "requirement": "O",
                        "repeat": 1,
                        "notes": [
                            "C003-05 modifies the value in C003-02 and C003-08."
                        ]
                    },
                    {
                        "position": "06",
                        "elementId": "1339",
                        "name": "Procedure Modifier",
                        "requirement": "O",
                        "repeat": 1,
                        "notes": [
                            "C003-06 modifies the value in C003-02 and C003-08."
                        ]
                    },
                    {
                        "position": "07",
                        "elementId": "352",
                        "name": "Description",
                        "requirement": "O",
                        "repeat": 1,
                        "notes": [
                            "C003-07 is the description of the procedure identified in C003-02."
                        ]
                    },
                    {
                        "position": "08",
                        "elementId": "234",
                        "name": "Product/Service ID",
                        "requirement": "O",
                        "repeat": 1,
                        "notes": [
                            "C003-08 represents the ending value in the range in which the code occurs."
                        ]
                    }
                ]
            },
            {
                "position": "07",
                "elementId": "380",
                "name": "Quantity",
                "requirement": "O",
                "repeat": 1,
                "notes": [
                    "SVC07 is the original submitted units of service."
                ]
            }
        ]
    },
    "TRN": {
        "name": "Trace",
        "purpose": "To uniquely identify a transaction to an application",
        "elements": [
            {
                "position": "01",
                "elementId": "481",
                "name": "Trace Type Code",
                "requirement": "M",
                "repeat": 1
            },
            {
                "position": "02",
                "elementId": "127",
                "name": "Reference Identification",
                "requirement": "M",
                "repeat": 1,
                "notes": [
                    "TRN02 provides unique identification for the transaction."
                ]
            },
            {
                "position": "03",
                "elementId": "509",
                "name": "Originating Company Identifier",
                "requirement": "O",
                "repeat": 1,
                "notes": [
                    "TRN03 identifies an organization."
                ]
            },
            {
                "position": "04",
                "elementId": "127",
                "name": "Reference Identification",
                "requirement": "O",
                "repeat": 1,
                "notes": [
                    "TRN04 identifies a further subdivision within the organization."
                ]
            }
        ]
    },
    "TS2": {
        "name": "Transaction Supplemental Statistics",
        "purpose": "To provide supplemental summary control information by provider fiscal year and bill type",
        "elements": [
            {
                "position": "01",
                "elementId": "782",
                "name": "Monetary Amount",
                "requirement": "O",
                "repeat": 1,
                "notes": [
                    "TS201 is the total diagnosis related group (DRG) amount."
                ]
            },
            {
                "position": "02",
                "elementId": "782",
                "name": "Monetary Amount",
                "requirement": "O",
                "repeat": 1,
                "notes": [
                    "TS202 is the total federal specific amount."
                ]
            },
            {
                "position": "03",
                "elementId": "782",
                "name": "Monetary Amount",
                "requirement": "O",
                "repeat": 1,
                "notes": [
                    "TS203 is the total hospital specific amount."
                ]
            },
            {
                "position": "04",
                "elementId": "782",
                "name": "Monetary Amount",
                "requirement": "O",
                "repeat": 1,
                "notes": [
                    "TS204 is the total disproportionate share amount."
                ]
            },
            {
                "position": "05",
                "elementId": "782",
                "name": "Monetary Amount",
                "requirement": "O",
                "repeat": 1,
                "notes": [
                    "TS205 is the total capital amount."
                ]
            },
            {
                "position": "06",
                "elementId": "782",
                "name": "Monetary Amount",
                "requirement": "O",
                "repeat": 1,
                "notes": [
                    "TS206 is the total indirect medical education amount."
                ]
            },
            {
                "position": "07",
                "elementId": "380",
                "name": "Quantity",
                "requirement": "O",
                "repeat": 1,
                "notes": [
                    "TS207 is the total number of outlier days."
                ]
            },
            {
                "position": "08",
                "elementId": "782",
                "name": "Monetary Amount",
                "requirement": "O",
                "repeat": 1,
                "notes": [
                    "TS208 is the total day outlier amount."
                ]
            },
            {
                "position": "09",
                "elementId": "782",
                "name": "Monetary Amount",
                "requirement": "O",
                "repeat": 1,
                "notes": [
                    "TS209 is the total cost outlier amount."
                ]
            },
            {
                "position": "10",
                "elementId": "380",
                "name": "Quantity",
                "requirement": "O",
                "repeat": 1,
                "notes": [
                    "TS210 is the diagnosis related group (DRG) average length of stay."
                ]
            },
            {
                "position": "11",
                "elementId": "380",
                "name": "Quantity",
                "requirement": "O",
                "repeat": 1,
                "notes": [
                    "TS211 is the total number of discharges."
                ]
            },
            {
                "position": "12",
                "elementId": "380",
                "name": "Quantity",
                "requirement": "O",
                "repeat": 1,
                "notes": [
                    "TS212 is the total number of cost report days."
                ]
            },
            {
                "position": "13",
                "elementId": "380",
                "name": "Quantity",
                "requirement": "O",
                "repeat": 1,
                "notes": [
                    "TS213 is the total number of covered days."
                ]
            },
            {
                "position": "14",
                "elementId": "380",
                "name": "Quantity",
                "requirement": "O",
                "repeat": 1,
                "notes": [
                    "TS214 is total number of non-covered days."
                ]
            },
            {
                "position": "15",
                "elementId": "782",
                "name": "Monetary Amount",
                "requirement": "O",
                "repeat": 1,
                "notes": [
                    "TS215 is the total Medicare Secondary Payer (MSP) pass- through amount calculated for a non-Medicare payer."
                ]
            },
            {
                "position": "16",
                "elementId": "380",
                "name": "Quantity",
                "requirement": "O",
                "repeat": 1,
                "notes": [
                    "TS216 is the average diagnosis-related group (DRG) weight."
                ]
            },
            {
                "position": "17",
                "elementId": "782",
                "name": "Monetary Amount",
                "requirement": "O",
                "repeat": 1,
                "notes": [
                    "TS217 is the total prospective payment system (PPS) capital, federal-specific portion, diagnosis-related group (DRG) amount."
                ]
            },
            {
                "position": "18",
                "elementId": "782",
                "name": "Monetary Amount",
                "requirement": "O",
                "repeat": 1,
                "notes": [
                    "TS218 is the total prospective payment system (PPS) capital, hospital-specific portion, diagnosis-related group (DRG) amount."
                ]
            },
            {
                "position": "19",
                "elementId": "782",
                "name": "Monetary Amount",
                "requirement": "O",
                "repeat": 1,
                "notes": [
                    "TS219 is the total prospective payment system (PPS) disproportionate share, hospital diagnosis-related group (DRG) amount."
                ]
            }
        ]
    },
    "TS3": {
        "name": "Transaction Statistics",
        "purpose": "To supply provider-level control information",
        "elements": [
            {
                "position": "01",
                "elementId": "127",
                "name": "Reference Identification",
                "requirement": "M",
                "repeat": 1,
                "notes": [
                    "TS301 is the provider number."
                ]
            },
            {
                "position": "02",
                "elementId": "1331",
                "name": "Facility Code Value",
                "requirement": "M",
                "repeat": 1
            },
            {
                "position": "03",
                "elementId": "373",
                "name": "Date",
                "requirement": "M",
                "repeat": 1,
                "notes": [
                    "TS303 is the last day of the provider's fiscal year."
                ]
            },
            {
                "position": "04",
                "elementId": "380",
                "name": "Quantity",
                "requirement": "M",
                "repeat": 1,
                "notes": [
                    "TS304 is the total number of claims."
                ]
            },
            {
                "position": "05",
                "elementId": "782",
                "name": "Monetary Amount",
                "requirement": "M",
                "repeat": 1,
                "notes": [
                    "TS305 is the total of reported charges."
                ]
            },
            {
                "position": "06",
                "elementId": "782",
                "name": "Monetary Amount",
                "requirement": "O",
                "repeat": 1,
                "notes": [
                    "TS306 is the total of covered charges."
                ]
            },
            {
                "position": "07",
                "elementId": "782",
                "name": "Monetary Amount",
                "requirement": "O",
                "repeat": 1,
                "notes": [
                    "TS307 is the total of noncovered charges."
                ]
            },
            {
                "position": "08",
                "elementId": "782",
                "name": "Monetary Amount",
                "requirement": "O",
                "repeat": 1,
                "notes": [
                    "TS308 is the total of denied charges."
                ]
            },
            {
                "position": "09",
                "elementId": "782",
                "name": "Monetary Amount",
                "requirement": "O",
                "repeat": 1,
                "notes": [
                    "TS309 is the total provider payment."
                ]
            },
            {
                "position": "10",
                "elementId": "782",
                "name": "Monetary Amount",
                "requirement": "O",
                "repeat": 1,
                "notes": [
                    "TS310 is the total amount of interest paid."
                ]
            },
            {
                "position": "11",
                "elementId": "782",
                "name": "Monetary Amount",
                "requirement": "O",
                "repeat": 1,
                "notes": [
                    "TS311 is the total contractual adjustment."
                ]
            },
            {
                "position": "12",
                "elementId": "782",
                "name": "Monetary Amount",
                "requirement": "O",
                "repeat": 1,
                "notes": [
                    "TS312 is the total Gramm-Rudman Reduction."
                ]
            },
            {
                "position": "13",
                "elementId": "782",
                "name": "Monetary Amount",
                "requirement": "O",
                "repeat": 1,
                "notes": [
                    "TS313 is the total Medicare Secondary Payer (MSP) primary payer amount."
                ]
            },
            {
                "position": "14",
                "elementId": "782",
                "name": "Monetary Amount",
                "requirement": "O",
                "repeat": 1,
                "notes": [
                    "TS314 is the total blood deductible amount in dollars."
                ]
            },
            {
                "position": "15",
                "elementId": "782",
                "name": "Monetary Amount",
                "requirement": "O",
                "repeat": 1,
                "notes": [
                    "TS315 is the summary of non-lab charges."
                ]
            },
            {
                "position": "16",
                "elementId": "782",
                "name": "Monetary Amount",
                "requirement": "O",
                "repeat": 1,
                "notes": [
                    "TS316 is the total coinsurance amount."
                ]
            },
            {
                "position": "17",
                "elementId": "782",
                "name": "Monetary Amount",
                "requirement": "O",
                "repeat": 1,
                "notes": [
                    "TS317 is the Health Care Financing Administration Common Procedural Coding System (HCPCS) reported charges."
                ]
            },
            {
                "position": "18",
                "elementId": "782",
                "name": "Monetary Amount",
                "requirement": "O",
                "repeat": 1,
                "notes": [
                    "TS318 is the total Health Care Financing Administration Common Procedural Coding System (HCPCS) payable amount."
                ]
            },
            {
                "position": "19",
                "elementId": "782",
                "name": "Monetary Amount",
                "requirement": "O",
                "repeat": 1,
                "notes": [
                    "TS319 is the total deductible amount."
                ]
            },
            {
                "position": "20",
                "elementId": "782",
                "name": "Monetary Amount",
                "requirement": "O",
                "repeat": 1,
                "notes": [
                    "TS320 is the total professional component amount."
                ]
            },
            {
                "position": "21",
                "elementId": "782",
                "name": "Monetary Amount",
                "requirement": "O",
                "repeat": 1,
                "notes": [
                    "TS321 is the total Medicare Secondary Payer (MSP) patient liability met."
                ]
            },
            {
                "position": "22",
                "elementId": "782",
                "name": "Monetary Amount",
                "requirement": "O",
                "repeat": 1,
                "notes": [
                    "TS322 is the total patient reimbursement."
                ]
            },
            {
                "position": "23",
                "elementId": "380",
                "name": "Quantity",
                "requirement": "O",
                "repeat": 1,
                "notes": [
                    "TS323 is the total periodic interim payment (PIP) number of claims."
                ]
            },
            {
                "position": "24",
                "elementId": "782",
                "name": "Monetary Amount",
                "requirement": "O",
                "repeat": 1,
                "notes": [
                    "TS324 is total periodic interim payment (PIP) adjustment."
                ]
            }
        ]
    }
};
// Export for use in browser and Node
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { SEGMENT_REFERENCE };
}
