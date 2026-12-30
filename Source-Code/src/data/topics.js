export const TOPICS = [
  {
    id: 'chain-of-custody',
    title: 'Chain of Custody',
    category: 'Evidence Handling',
    summary: 'Tracking who handled digital evidence, when, where, and why.',
    explanation: [
      'Chain of custody documents the chronological record of custody, control, transfer, analysis, and disposition of digital evidence.',
      'Clear records help establish authenticity and integrity so a court can trust that the evidence has not been altered in an unauthorized way.',
    ],
    example: 'Recording hash values, storage location, collector identity, timestamps, and every transfer of custody in a signed log.',
    references: ['NIST SP 800-86 — Integrating Forensic Techniques into Incident Response'],
  },
  {
    id: 'data-integrity',
    title: 'Data Integrity & Hashing',
    category: 'Technical Preservation',
    summary: 'Using cryptographic hashes to prove evidence has not changed.',
    explanation: [
      'Hashing produces a fixed-length fingerprint of a file or disk image. Identical original and copied hashes confirm integrity during transfer and storage.',
      'Hashes should be computed at acquisition time and verified periodically and before analysis.',
    ],
    example: 'Computing SHA-256 checksums when creating a forensic image and verifying them on write-blocked media.',
    references: ['NIST SP 800-86', 'ISO/IEC 27037 — Guidelines for identification, collection, acquisition and preservation of digital evidence'],
  },
  {
    id: 'forensic-imaging',
    title: 'Forensic Imaging',
    category: 'Acquisition',
    summary: 'Creating exact, verifiable bit-by-bit copies without altering the original.',
    explanation: [
      'A forensic image captures the entire content of storage media, including unallocated space and file system metadata, without modifying the source.',
      'Write blockers are used to prevent accidental writes to original media during acquisition.',
    ],
    example: 'Acquiring a drive using a hardware write blocker and documenting serial numbers, imaging tool version, and start/end times.',
    references: ['ISO/IEC 27037', 'SWGDE Best Practices for Digital Evidence Collection'],
  },
  {
    id: 'metadata-preservation',
    title: 'Metadata Preservation',
    category: 'Evidence Handling',
    summary: 'Keeping timestamps, origin, and context intact on digital files.',
    explanation: [
      'Metadata such as creation time, modification time, author, and file path can be crucial for proving relevance and provenance.',
      'Copying files carelessly can overwrite metadata, so forensically sound methods or proper preservation exports are essential.',
    ],
    example: 'Preserving native file metadata alongside exported reports and recording time zone settings.',
    references: ['ISO/IEC 27037', 'RFC 3227 — Guidelines for Evidence Collection and Archiving'],
  },
  {
    id: 'legal-holds',
    title: 'Legal Holds & Spoliation',
    category: 'Legal Process',
    summary: 'Preserving potentially relevant evidence when litigation is anticipated.',
    explanation: [
      'When litigation is reasonably anticipated, an organization has a duty to suspend routine deletion and preserve relevant data.',
      'Spoliation — losing or destroying evidence after a preservation duty arises — can lead to sanctions or adverse inference instructions.',
    ],
    example: 'Issuing a written legal hold notice to custodians and confirming suspension of automated log rotation and mailbox purging.',
    references: ['Federal Rules of Civil Procedure Rule 37(e)'],
  },
]
