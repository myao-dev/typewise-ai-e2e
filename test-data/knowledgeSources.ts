export type KnowledgeSource = {
  sourceName: string;
  whenToUse: string;
  content: string;
  accessLevel: 'Fully public';
};

export const laptopRepairWarrantyPolicy: KnowledgeSource = {
  sourceName: 'Laptop Repair & Warranty Policy',
  whenToUse:
    'Use this source when customers ask about laptop warranty, laptop battery issues, laptop screen damage, laptop keyboard problems, laptop repairs, or laptop repair time. If the customer only mentions "computer" without specifying the device type, ask a clarifying question before using this source.',
  content: `Laptop Repair & Warranty Policy

1. Warranty
All laptops include a 24-month standard warranty covering manufacturing defects.

2. Battery
Battery replacement is covered only within the first 12 months if battery health is below 80%.

3. Screen Damage
Accidental screen damage is not covered under warranty and is offered as a paid repair.

4. Loan Device
Business Plan customers can request a temporary loan laptop during repair.

5. Repair Time
Typical repair time is 5–7 business days after the laptop arrives at the repair center.`,
  accessLevel: 'Fully public'
};

export const desktopRepairWarrantyPolicy: KnowledgeSource = {
  sourceName: 'Desktop Repair & Warranty Policy',
  whenToUse:
    'Use this source when customers ask about desktop computers, desktop warranty, power failures, motherboard problems, desktop hardware repairs, or desktop repair time. If the customer only mentions "computer" without specifying the device type, ask a clarifying question before using this source.',
  content: `Desktop Repair & Warranty Policy

1. Warranty
All desktop computers include a 36-month standard warranty covering manufacturing defects.

2. Power Supply
Faulty power supplies are covered during the warranty period.

3. Motherboard
Motherboard failures caused by manufacturing defects are covered under warranty.

4. On-site Service
Business Plan customers are eligible for on-site repair instead of returning the desktop to the service center.

5. Repair Time
Typical repair time is 3–5 business days. On-site service is usually scheduled within two business days.`,
  accessLevel: 'Fully public'
};

export const knowledgeSources: KnowledgeSource[] = [
  laptopRepairWarrantyPolicy,
  desktopRepairWarrantyPolicy
];
