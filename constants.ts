import { Case, CaseStatus, CaseType } from "./types";

export const MOCK_CASES: Case[] = [
  {
    id: '1',
    caseNumber: 'WP(C) 1234/2024',
    title: 'Sharma v. State of Karnataka',
    client: {
      id: 'c1',
      name: 'Rahul Sharma',
      contact: '+91 9876543210',
      email: 'rahul.s@example.com'
    },
    type: CaseType.CONSTITUTIONAL,
    court: 'High Court of Karnataka',
    filingDate: '2024-01-15',
    status: CaseStatus.ACTIVE,
    nextHearing: '2024-06-10',
    opposingParty: 'State of Karnataka',
    description: 'Writ petition challenging land acquisition notification under Article 226.',
    documents: [],
    notes: 'Focus on violation of procedure established by Land Acquisition Act 2013.'
  },
  {
    id: '2',
    caseNumber: 'CR 450/2023',
    title: 'State v. Mehta',
    client: {
      id: 'c2',
      name: 'Vikram Mehta',
      contact: '+91 9898989898',
      email: 'v.mehta@example.com'
    },
    type: CaseType.CRIMINAL,
    court: 'Sessions Court, Mumbai',
    filingDate: '2023-11-20',
    status: CaseStatus.PENDING,
    nextHearing: '2024-05-28',
    opposingParty: 'State of Maharashtra',
    description: 'Anticipatory bail application under Section 438 CrPC.',
    documents: [],
    notes: 'Need to highlight lack of prima facie evidence and cooperation with investigation.'
  },
  {
    id: '3',
    caseNumber: 'OS 56/2024',
    title: 'TechCorp v. InnovateSolutions',
    client: {
      id: 'c3',
      name: 'TechCorp India Pvt Ltd',
      contact: 'legal@techcorp.in',
      email: 'legal@techcorp.in'
    },
    type: CaseType.CORPORATE,
    court: 'Commercial Court, Bengaluru',
    filingDate: '2024-02-01',
    status: CaseStatus.ACTIVE,
    nextHearing: '2024-06-15',
    opposingParty: 'InnovateSolutions LLP',
    description: 'Suit for specific performance of contract and damages for breach.',
    documents: [],
    notes: 'Prepare affidavit of evidence for the Director.'
  }
];

export const DOCUMENT_TYPES = [
  "Vakalatnama",
  "Plaint (Civil Suit)",
  "Written Statement",
  "Bail Application (u/s 437/439 CrPC)",
  "Anticipatory Bail (u/s 438 CrPC)",
  "Writ Petition (Article 226/32)",
  "Legal Notice",
  "Affidavit",
  "Application for Adjournment",
  "Section 138 NI Act Complaint"
];
