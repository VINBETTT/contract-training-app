export const contractsData = {
  cda: {
    id: 'cda',
    title: 'CDA (Confidential Disclosure Agreement)',
    description: 'Protect sensitive information shared between parties.',
    mockText: `MUTUAL CONFIDENTIALITY AND NON-DISCLOSURE AGREEMENT

1. Confidential Information. As used herein, Confidential Information means all information disclosed before, on, or after the Effective Date by one party to the other party... including all information concerning the Discloser's past, present and future business affairs.

2. Obligations of Confidentiality. The Recipient shall protect and safeguard the Discloser's Confidential Information from unauthorized access, use or disclosure using at least the same standard of care as it uses to protect its own.

11. Term and Termination. The term of this Agreement shall commence on the Effective Date and shall continue until the expiration of the Business Purpose. Notwithstanding the termination, each party's rights and obligations to maintain confidentiality shall survive for a minimum period of ten (10) years from the termination date (the "Survival Period").`,
    points: [
      {
        id: 'cda-term',
        label: 'Term (Duration) / Survival Period',
        description: 'Verify the confidentiality period. Our standard text requires survival of ten (10) years from termination.',
        negotiability: 'flexible'
      },
      {
        id: 'cda-def-conf',
        label: 'Definition of "Confidential Information"',
        description: 'Check how broad or narrow the definition is. It must appropriately cover pharmaceutical products, compounds, unpatented inventions, etc.',
        negotiability: 'strict'
      },
      {
        id: 'cda-def-rep',
        label: 'Definition of "Representative"',
        description: 'Ensure that the definition properly covers who is allowed to receive the information on a need-to-know basis.',
        negotiability: 'strict'
      }
    ]
  },
  consulting: {
    id: 'consulting',
    title: 'Consulting Agreement',
    description: 'Contract for independent professional services.',
    mockText: `CONSULTING AGREEMENT

1. Services: Company hereby retains Consultant, and Consultant hereby agrees to perform for Company, certain services assigned to Consultant by the Company as set forth on Exhibit A.

2. Consideration/Compensation: In exchange for the full, prompt, and satisfactory performance, Company shall provide Consultant compensation at a set amount. Company will be invoiced on the first day of each month. Payment terms: net thirty (30) days from receipt of invoice.

4. Ownership of Work Product: Consultant agrees to assign and does hereby assign to Company his/her entire right, title and interest, including without limitation any copyright, patent, trade secret in and to the Work Product. All Work Product shall be the Company's sole and exclusive property.

5. Noncompetition; Nonsolicitation: During the period of this Agreement, and for a period of one year thereafter, Consultant shall not directly or indirectly engage in any business or activity which involves VDA.

7. Termination: This Agreement shall be effective on the date hereof and shall continue for the term set forth, unless sooner terminated by either party upon 30 days\' prior written notice.`,
    points: [
      {
        id: 'ca-service',
        label: 'Service Description & Objectives',
        description: 'Ensure the specific scope of consulting services, deliverables, and objectives are clearly described in Exhibit A.',
        negotiability: 'strict'
      },
      {
        id: 'ca-term',
        label: 'Contract Time Frame',
        description: 'Review the duration of the agreement to ensure it matches the business need.',
        negotiability: 'flexible'
      },
      {
        id: 'ca-comp',
        label: 'Compensation & Contract Budget',
        description: 'Verify if compensation is hourly charge or monthly retainer, and check if it aligns with the strict internal Budget.',
        negotiability: 'flexible'
      },
      {
        id: 'ca-termination',
        label: 'Convenient Termination',
        description: 'Ensure there is a convenient termination clause (e.g., without cause, upon 30-day written notice).',
        negotiability: 'strict'
      },
      {
        id: 'ca-insurance',
        label: 'Insurance Requirements',
        description: 'Check what specific insurance the consultant is required to hold. If the consultant is an individual rather than an agency, this can be handled more flexibly.',
        negotiability: 'flexible'
      },
      {
        id: 'ca-competing',
        label: 'Competing Term / Non-Solicitation',
        description: 'Consultant cannot engage in similar consulting services for competitors. However, if the consultant is an industry expert, this can be negotiated flexibly.',
        negotiability: 'flexible'
      },
      {
        id: 'ca-ip',
        label: 'IP, Work Product, and Background Info',
        description: 'If the IP or Work Product is generated using the company\'s Confidential Information, it MUST belong to the company (Strict). Other background information or independent IP can be treated flexibly.',
        negotiability: 'strict'
      }
    ]
  },
  work_order: {
    id: 'work_order',
    title: 'Work Order',
    description: 'Specific statement of work tied to an MSA.',
    mockText: `STATEMENT OF WORK #XX

Pursuant to the Master Service Agreement, this Work Order is entered into between the Parties.

Scope of Services / Deliverables: The vendor will provide clinical operations support as defined below.
Budget / Cost: The total budget for this Work Order shall not exceed $XXX,XXX.
Payment Terms: All invoices shall be paid within thirty (30) days of receipt.`,
    points: [
      {
        id: 'wo-services',
        label: 'Service, Objectives & Milestones',
        description: 'Understand exactly what this work order is doing, objectives, what services/deliverables are provided.',
        negotiability: 'strict'
      },
      {
        id: 'wo-budget',
        label: 'Exact Budget Alignment',
        description: 'Verify the exact budget/cost requested and ensure it does not exceed the project limit.',
        negotiability: 'flexible'
      },
      {
        id: 'wo-payment-term',
        label: 'Payment Terms (30 Days)',
        description: 'Check that payment terms are strictly 30 days (no 60 days). This is our firm standard.',
        negotiability: 'strict'
      },
      {
        id: 'wo-payment-schedule',
        label: 'Payment Schedule & Upfront',
        description: 'For small experiments, our standard is that the invoice is sent only after completion of the study and receipt of the final data/deliverable. If an upfront payment is requested, our standard is 20%, but this is negotiable depending on the vendor.',
        negotiability: 'flexible'
      }
    ]
  },
  msa: {
    id: 'msa',
    title: 'MSA (Master Service Agreement)',
    description: 'Umbrella agreement for ongoing clinical operations or services.',
    mockText: `MASTER SERVICES AGREEMENT

2. Scope of Work.
2.1 Scope of Agreement. This Agreement permits the Parties to contract for Services through the execution of one or more Statements of Work. This Agreement does not obligate Company to engage Service Provider to provide any Services.

3. Payment.
3.2 Invoices; Payment. All invoiced amounts shall be in U.S. dollars. Unless otherwise specified in the applicable Statement of Work, Company shall pay each invoice within thirty (30) days of receipt thereof.

5. Ownership of Company Materials, Results and Work Product.
5.3 Work Product. Service Provider understands and agrees that all Work Product is and will be the sole property of Company. Any Work Product will be owned solely by Company.

8. Term, Termination.
8.4 Termination for Convenience. Company may terminate this Agreement or any Statement of Work at any time, without penalty, upon thirty (30) days' prior written notice to Service Provider.`,
    points: [
      {
        id: 'msa-ip',
        label: 'Intellectual Property & Work Product',
        description: 'Ensure that any IP or Work Product generated for the company using the company\'s resources or confidential information is assigned solely to the Company.',
        negotiability: 'strict'
      },
      {
        id: 'msa-payment',
        label: 'Payment Terms (30 days)',
        description: 'Check that standard payment term is 30 days net from invoice receipt.',
        negotiability: 'flexible'
      },
      {
        id: 'msa-term',
        label: 'Termination',
        description: 'Must include an option to terminate for convenience upon thirty (30) days prior written notice.',
        negotiability: 'strict'
      },
      {
        id: 'msa-legal',
        label: 'Legal Counsel Review',
        description: 'If we are using the other party\'s template rather than our own, we strongly recommend/require a legal review because it will contain many unfamiliar general terms and conditions.',
        negotiability: 'strict'
      },
      {
        id: 'msa-insurance',
        label: 'Insurance Requirements',
        description: 'Verify that the counterparty has sufficient insurance coverage as mandated by our standard requirements.',
        negotiability: 'strict'
      },
      {
        id: 'msa-gov-law',
        label: 'Governing Law',
        description: 'We prefer New York State as the governing law. If the counterparty rejects this, our fallback preference is to "remain silent" in the contract rather than accepting their state\'s law.',
        negotiability: 'flexible'
      },
      {
        id: 'msa-indemnification',
        label: 'Indemnification',
        description: 'Review the indemnification clause carefully to ensure our company is adequately protected against third-party claims, liabilities, and counterparty breaches.',
        negotiability: 'strict'
      },
      {
        id: 'msa-affiliates',
        label: 'Affiliates Inclusion',
        description: 'Check to ensure that the agreement appropriately covers or includes our corresponding Affiliates where necessary.',
        negotiability: 'strict'
      },
      {
        id: 'msa-liability',
        label: 'Limit of Liability',
        description: 'Ensure liability limits DO NOT apply to confidentiality breaches, gross negligence, fraud, or indemnification obligations, as explicitly defined in our MSA template.',
        negotiability: 'strict'
      }
    ]
  }
};
