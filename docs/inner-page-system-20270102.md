# Polytechnic inner-page development (PR #20)
The approved three pilots are kept unchanged; the homepage is untouched except the shared footer crest's contrast treatment. Every other route now uses a bounded, Blueprint inner-page layout; task-specific content and visual structures preserve verified data, navigation, dynamic news/leadership and document links.

## Content governance
- Branch pages retain all verified 2026 projects, visits, labs and syllabus examples; potential careers are not promises.
- Campus hostel/bus details are local, based on Trust confirmation. The transport finder is retained.
- Selected eight reporting years and 179 reported placements in 2025–26 remain unchanged, with source links. Disputed years are not restored.
- Course entry and degree checker data/form scripts are unchanged. Site-specific contact and WhatsApp destinations remain unchanged.
- Existing current mandatory disclosure tables, approved-intake facts, official AICTE/DoTE sources and grievance reporting contacts are retained. The public page provides verified available records only, with an aggregate teaching count and a separate dated staff disclosure extract PDF. The gap list below remains internal. The extract is not a complete AICTE mandatory-disclosure document; obtain the office-approved consolidated disclosure and all required data before launch. Resolve before launch: approval/affiliation documents, required student–faculty/cadre ratios, audited financial statements for the last three financial years, faculty service details, approved fees/refund policy, committee rosters. See src/data/needs.ts (poly-disclosure-extra, poly-dote-code, poly-committees). No fabricated files or blanket claim of compliance.
- Civil third-year internship evidence and other pending photo requests remain in the internal register. The project and industry page now lists only actual dated activities; no empty placeholder cells or invented records.
- Public-facing operative details (current eligibility, availability, mandatory records and working contact paths) remain where they affect a real decision; copy no longer exposes optional internal audit notes.

## Source and change boundaries
Primary sources: office data in polytechnicOffice.ts, records.ts, admissions.ts, programmes.ts, disclosures.ts, transport/hostel Trust data, genuine existing media; prior peer shortlist in docs/inner-page-pilot-20270102.md. No changes to regulated data, protected content, CMS, secrets, DNS or deployment settings. Candidate stays on PR #20 until review.
