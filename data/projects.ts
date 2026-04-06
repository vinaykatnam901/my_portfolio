import type { Project } from '@/types'

export const projects: Project[] = [
  {
    id: 'validation-framework',
    title: 'Pre-Processing Validation Framework',
    description: 'Built an AWS Lambda and Cleo CIC intake validation layer that runs automated checks on inbound 837 claim files before they reach downstream systems. Cut manual triage volume by 40% and eliminated a recurring class of format-related rejections.',
    challenge: 'Claims processing teams were spending hours manually triaging 837 format errors that should have been caught upstream. Rejections from downstream systems created delays and operational friction.',
    solution: 'Designed an event-driven validation pipeline using AWS Lambda triggered on S3 file arrival. Integrated with Cleo CIC to run format checks, segment validation, and business rule enforcement before files enter the claims engine.',
    impact: [
      '40% reduction in manual triage volume',
      'Eliminated format-related rejections at downstream',
      'Average validation time: <2 seconds per file'
    ],
    technologies: ['AWS Lambda', 'Cleo Integration Cloud', 'Python', 'S3', 'CloudWatch', 'HIPAA X12 837'],
    category: 'automation'
  },
  {
    id: 'silent-defect-detection',
    title: 'Silent Defect Detection & Resolution',
    description: 'Identified a production defect that had gone completely undetected: a non-standard maintenance type code in inbound 834 files was silently terminating active member records with no 997 error. Found the pattern through SQL reconciliation, coordinated the fix with the trading partner, and resolved it before members were incorrectly disenrolled.',
    challenge: 'Standard 997 acknowledgments were reporting successful processing, but member enrollment records were being silently terminated. No errors surfaced in monitoring dashboards or logs.',
    solution: 'Built cross-file SQL reconciliation queries comparing 834 transaction volumes against member database updates. Identified anomalous maintenance type codes that violated HIPAA specification but passed basic validation. Worked with the trading partner to correct their output format.',
    impact: [
      'Prevented incorrect member disenrollment',
      'Zero 997 errors — completely silent failure mode',
      'Created reusable SQL validation queries for ongoing monitoring'
    ],
    technologies: ['SQL Server', 'HIPAA X12 834', 'Cleo CIC', 'IBM Sterling', 'SSRS'],
    category: 'problem-solving'
  },
  {
    id: 'eligibility-automation',
    title: 'Eligibility & Enrollment Automation',
    description: 'Automated eligibility and enrollment transaction scheduling using Cleo Scheduler, improving processing throughput by 35% and eliminating daily manual hand-offs between operations and IT.',
    challenge: 'Daily 834 enrollment and 270/271 eligibility workflows required manual operator intervention for file routing, scheduling, and exception handling. Processing delays affected downstream claims and member inquiries.',
    solution: 'Designed event-driven orchestrations in Cleo CIC with automated scheduling, retry logic, and exception routing. Built proactive monitoring dashboards with real-time alerts for processing failures.',
    impact: [
      '35% improvement in processing throughput',
      'Zero manual hand-offs required',
      'Production incidents dropped significantly'
    ],
    technologies: ['Cleo Integration Cloud', 'Cleo Scheduler', 'HIPAA X12 834/270/271', 'AS2', 'SFTP'],
    category: 'automation'
  },
  {
    id: 'partner-onboarding-optimization',
    title: 'Trading Partner Onboarding Optimization',
    description: 'Built reusable onboarding templates and mapping configurations in IBM Sterling and Gentran that cut average trading partner onboarding time from 4–6 weeks to 2–3 weeks — a 50% reduction across the partner base.',
    challenge: 'Each new trading partner required custom mapping development, connectivity setup, and UAT coordination. The manual approach created bottlenecks and delayed go-live dates.',
    solution: 'Created standardized mapping templates for common X12 transaction sets (850/855/856/810), automated connectivity setup workflows, and built reusable business process orchestrations in GPM. Documented UAT runbooks for operations teams.',
    impact: [
      '50% reduction in onboarding time (6 weeks → 3 weeks)',
      'Applied across 30+ global trading partners',
      'Reduced mapping development effort by 60%'
    ],
    technologies: ['IBM Sterling B2B Integrator', 'Gentran Map Editor', 'BPML/GPM', 'X12 Standards', 'AS2/SFTP'],
    category: 'efficiency'
  },
  {
    id: 'operational-etl-pipeline',
    title: 'Operational Intelligence Pipeline',
    description: 'Built Python-based ETL pipelines pushing EDI transaction logs into Google BigQuery, giving operations leadership a daily view into partner volumes, failure rates, and SLA trends that previously required manual extraction.',
    challenge: 'Operations teams lacked visibility into real-time EDI transaction metrics. Reporting required manual log extraction and Excel analysis, delaying identification of partner issues and SLA breaches.',
    solution: 'Designed automated ETL workflows using Python scripts to extract transaction logs from Sterling B2Bi, transform data for analytics, and load into BigQuery. Built Power BI dashboards for business users.',
    impact: [
      'Real-time visibility into partner transaction volumes',
      'Automated SLA breach detection',
      'Eliminated manual log extraction'
    ],
    technologies: ['Python', 'Google BigQuery', 'IBM Sterling B2B Integrator', 'Power BI', 'SQL'],
    category: 'analytics'
  }
]
