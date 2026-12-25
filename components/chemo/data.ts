export type Verdict = 'verified' | 'false' | 'unverified'
export type CheckKind = 'Link' | 'Headline' | 'Media'

export type Source = {
  name: string
  domain: string
  stance: 'Corroborates' | 'Contradicts' | 'Inconclusive'
  date: string
}

export type Check = {
  id: string
  kind: CheckKind
  title: string
  origin: string
  verdict: Verdict
  confidence: number
  manipulation: number
  manipulationLabel: string
  summary: string
  sources: Source[]
  time: string
  dateGroup: 'Today' | 'Yesterday' | 'Earlier'
}

export const verdictMeta: Record<Verdict, { label: string; colorClass: string }> = {
  verified: { label: 'Verified', colorClass: 'bg-verified' },
  false: { label: 'False', colorClass: 'bg-false' },
  unverified: { label: 'Unverified', colorClass: 'bg-unverified' },
}

export const checks: Check[] = [
  {
    id: 'chk_8F21A',
    kind: 'Link',
    title: 'usps-redelivery-fee.co/track?id=US9514',
    origin: 'SMS forward · +1 (602) 555-0148',
    verdict: 'false',
    confidence: 98,
    manipulation: 96,
    manipulationLabel: 'Phishing Probability',
    summary:
      'Domain registered 4 days ago via a privacy proxy and is not affiliated with the United States Postal Service. The page replicates USPS branding and requests card details for a $1.99 "redelivery fee". USPS does not charge redelivery fees by SMS link.',
    sources: [
      { name: 'USPS Official Advisory', domain: 'usps.com', stance: 'Contradicts', date: 'Dec 18, 2026' },
      { name: 'WHOIS Registry Record', domain: 'icann.org', stance: 'Contradicts', date: 'Dec 18, 2026' },
      { name: 'Google Safe Browsing', domain: 'transparencyreport.google.com', stance: 'Contradicts', date: 'Dec 22, 2026' },
      { name: 'FTC Consumer Alert', domain: 'consumer.ftc.gov', stance: 'Contradicts', date: 'Nov 30, 2026' },
    ],
    time: '09:42',
    dateGroup: 'Today',
  },
  {
    id: 'chk_7C04E',
    kind: 'Headline',
    title: 'ECB holds deposit rate at 2.00% for third consecutive meeting',
    origin: 'reuters.com',
    verdict: 'verified',
    confidence: 97,
    manipulation: 3,
    manipulationLabel: 'Fabrication Probability',
    summary:
      'The European Central Bank kept its deposit facility rate unchanged at 2.00% following its December 18 Governing Council meeting. The figure matches the official monetary policy decision and is consistent across independent wire services.',
    sources: [
      { name: 'ECB Monetary Policy Decision', domain: 'ecb.europa.eu', stance: 'Corroborates', date: 'Dec 18, 2026' },
      { name: 'Associated Press', domain: 'apnews.com', stance: 'Corroborates', date: 'Dec 18, 2026' },
      { name: 'Financial Times', domain: 'ft.com', stance: 'Corroborates', date: 'Dec 18, 2026' },
    ],
    time: '08:15',
    dateGroup: 'Today',
  },
  {
    id: 'chk_6B9D3',
    kind: 'Media',
    title: 'Video: Senator announces resignation outside Capitol (0:42)',
    origin: 'x.com/@capitolwire_live',
    verdict: 'unverified',
    confidence: 61,
    manipulation: 58,
    manipulationLabel: 'Deepfake Probability',
    summary:
      'Lip-sync analysis shows minor phoneme drift between 0:18 and 0:26, and the audio track lacks ambient noise consistent with the outdoor setting. No official statement or press-pool footage corroborates the announcement. Insufficient evidence to confirm or refute.',
    sources: [
      { name: 'Senate Press Gallery', domain: 'senate.gov', stance: 'Inconclusive', date: 'Dec 21, 2026' },
      { name: 'Frame-level forensics', domain: 'chemo-neo internal', stance: 'Inconclusive', date: 'Dec 21, 2026' },
      { name: 'C-SPAN Archive', domain: 'c-span.org', stance: 'Contradicts', date: 'Dec 21, 2026' },
    ],
    time: '21:07',
    dateGroup: 'Yesterday',
  },
  {
    id: 'chk_5A11F',
    kind: 'Headline',
    title: 'WHO declares new respiratory virus a global pandemic',
    origin: 'healthwatchdaily.net',
    verdict: 'false',
    confidence: 95,
    manipulation: 91,
    manipulationLabel: 'Fabrication Probability',
    summary:
      'No Public Health Emergency of International Concern has been declared by the World Health Organization in December 2026. The originating site has a documented history of fabricated health content.',
    sources: [
      { name: 'WHO Disease Outbreak News', domain: 'who.int', stance: 'Contradicts', date: 'Dec 20, 2026' },
      { name: 'CDC Newsroom', domain: 'cdc.gov', stance: 'Contradicts', date: 'Dec 20, 2026' },
    ],
    time: '14:30',
    dateGroup: 'Yesterday',
  },
  {
    id: 'chk_4E772',
    kind: 'Link',
    title: 'docs.google.com/forms/d/e/1FAIpQL…/viewform',
    origin: 'Email · hr-benefits@northwind.com',
    verdict: 'verified',
    confidence: 92,
    manipulation: 6,
    manipulationLabel: 'Phishing Probability',
    summary:
      'Link resolves to a Google Forms document owned by a verified Northwind Workspace account. Sender passes SPF, DKIM, and DMARC alignment. No credential fields detected.',
    sources: [
      { name: 'DMARC Alignment Check', domain: 'northwind.com', stance: 'Corroborates', date: 'Dec 19, 2026' },
      { name: 'Google Safe Browsing', domain: 'transparencyreport.google.com', stance: 'Corroborates', date: 'Dec 19, 2026' },
    ],
    time: 'Dec 19',
    dateGroup: 'Earlier',
  },
  {
    id: 'chk_3D0B8',
    kind: 'Media',
    title: 'Image: Flooded runway at Frankfurt Airport',
    origin: 'telegram · t.me/eu_breaking',
    verdict: 'false',
    confidence: 89,
    manipulation: 84,
    manipulationLabel: 'Deepfake Probability',
    summary:
      'Reverse-image search matches a 2019 photograph from Kuala Lumpur International Airport. Signage text was altered; diffusion artifacts detected around aircraft livery.',
    sources: [
      { name: 'Reverse Image Index', domain: 'tineye.com', stance: 'Contradicts', date: 'Dec 17, 2026' },
      { name: 'Fraport Operations Feed', domain: 'frankfurt-airport.com', stance: 'Contradicts', date: 'Dec 17, 2026' },
    ],
    time: 'Dec 17',
    dateGroup: 'Earlier',
  },
]

export function buildResultFromInput(input: string, fileName?: string): Check {
  const isUrl = /https?:\/\/|www\.|\.[a-z]{2,}\//i.test(input)
  const id = `chk_${Math.random().toString(16).slice(2, 7).toUpperCase()}`
  const now = new Date()
  const time = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`

  if (fileName) {
    return {
      ...checks[2],
      id,
      title: fileName,
      origin: 'Uploaded file',
      time,
      dateGroup: 'Today',
    }
  }
  if (isUrl) {
    return {
      ...checks[0],
      id,
      title: input.replace(/^https?:\/\//, '').slice(0, 64),
      origin: 'Submitted URL',
      time,
      dateGroup: 'Today',
    }
  }
  return {
    ...checks[1],
    id,
    title: input.slice(0, 90),
    origin: 'Pasted text',
    verdict: 'unverified',
    confidence: 54,
    manipulation: 41,
    summary:
      'The claim could not be matched to a primary source within the last 30 days. Two secondary outlets reference similar wording without attribution. Treat as unconfirmed until an authoritative statement is published.',
    sources: [
      { name: 'Associated Press', domain: 'apnews.com', stance: 'Inconclusive', date: 'Dec 22, 2026' },
      { name: 'Reuters Fact Check', domain: 'reuters.com', stance: 'Inconclusive', date: 'Dec 21, 2026' },
    ],
    time,
    dateGroup: 'Today',
  }
}
