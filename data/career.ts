import type { Experience, Skill } from '@/types'

export const careerPath: Experience[] = [
  {
    id: 'clover-health',
    company: 'Clover Health',
    position: 'Senior EDI Developer',
    duration: 'Feb 2024 - Present',
    summary: 'Owned HIPAA EDI lifecycle delivery for Medicare Advantage workflows across 20+ trading partners.',
    highlights: [
      'Built AWS Lambda + Cleo CIC validation checks for inbound 837 files',
      'Reduced manual triage by 40%',
      'Improved enrollment and eligibility throughput by 35%'
    ],
    environment: 'Cleo CIC, IBM Sterling, AWS Lambda, FHIR R4, Splunk, Kibana, SQL Server',
  },
  {
    id: 'iba',
    company: 'International Benefits Administrators',
    position: 'Senior EDI Integration Specialist',
    duration: 'Mar 2023 - Dec 2023',
    summary: 'Managed enrollment, remittance, and eligibility integrations in a high-volume third-party administrator environment.',
    highlights: [
      'Found a silent 834 maintenance type code defect through SQL reconciliation',
      'Accelerated trading partner onboarding by 30%',
      'Removed manual routing steps with Sterling BPM automation'
    ],
    environment: 'Cleo CIC, IBM Sterling B2B Integrator, SQL Server, SSRS, AS2, SFTP',
  },
  {
    id: 'apl-logistics',
    company: 'APL Logistics',
    position: 'EDI Integration Analyst',
    duration: 'Apr 2021 - Dec 2022',
    summary: 'Supported supply chain EDI across 30+ global suppliers and logistics partners.',
    highlights: [
      'Cut onboarding time from 4-6 weeks to 2-3 weeks',
      'Reduced failed transaction resolution time by 50%',
      'Built ETL pipelines for BigQuery-based operational reporting'
    ],
    environment: 'IBM Sterling, Gentran, Oracle DB, SQL Server, Power BI, Python, BigQuery',
  },
]

export const capabilityGroups: Skill[] = [
  {
    category: 'EDI Standards',
    items: ['837P/I', '834', '835', '270/271', '277CA', '850', '856', '997/999'],
  },
  {
    category: 'Platforms',
    items: ['Cleo CIC', 'IBM Sterling', 'Gentran', 'Edifecs', 'MuleSoft'],
  },
  {
    category: 'Automation',
    items: ['AWS Lambda', 'S3', 'CloudWatch', 'Python', 'BPML/GPM', 'Scheduler'],
  },
  {
    category: 'Connectivity',
    items: ['AS2', 'SFTP', 'PGP', 'SSL/TLS', 'REST', 'SOAP'],
  },
]