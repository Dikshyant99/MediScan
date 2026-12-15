/**
 * MOCK cabinet data, used until the medicines API is wired.
 * Expiry dates are real dates, so each medicine's status (expired, soon,
 * in date) is worked out from today's date.
 */

export type Member = {
  id: string;
  name: string;
  /** Avatar colour. */
  color: string;
  /** Text colour on the avatar. */
  onColor: string;
};

export type Medicine = {
  id: string;
  name: string;
  strength: string;
  memberId: string;
  /** ISO date (YYYY-MM-DD). Packs usually show only month and year, so use the last day of that month. */
  expiresOn: string;
  quantity: number;
  unit: 'strips' | 'tablets' | 'bottle' | 'tube';
};

export const MEMBERS: Member[] = [
  { id: 'you', name: 'You', color: '#0B2545', onColor: '#FFFFFF' },
  { id: 'mom', name: 'Mom', color: '#0F9D8F', onColor: '#FFFFFF' },
  { id: 'dad', name: 'Dad', color: '#F97362', onColor: '#0B2545' },
];

export const MEDICINES: Medicine[] = [
  { id: 'm1', name: 'Amoxicillin', strength: '250 mg', memberId: 'dad', expiresOn: '2026-12-02', quantity: 1, unit: 'strips' },
  { id: 'm2', name: 'Cetirizine', strength: '10 mg', memberId: 'you', expiresOn: '2026-12-22', quantity: 1, unit: 'strips' },
  { id: 'm3', name: 'Paracetamol', strength: '500 mg', memberId: 'mom', expiresOn: '2027-08-31', quantity: 2, unit: 'strips' },
  { id: 'm4', name: 'Vitamin D3', strength: '1000 IU', memberId: 'mom', expiresOn: '2028-01-31', quantity: 1, unit: 'bottle' },
  { id: 'm5', name: 'Omeprazole', strength: '20 mg', memberId: 'you', expiresOn: '2028-03-31', quantity: 2, unit: 'strips' },
];

export const memberById = (id: string) => MEMBERS.find((m) => m.id === id);
