export type SimulatorQuestion = {
  question: string;
  expectedSourceTitle: string;
  mustMention: string[];
  mustNotMention: string[];
};

export const simulatorQuestions: SimulatorQuestion[] = [
  {
    question: 'My laptop screen stopped working after 8 months. Is this covered by warranty?',
    expectedSourceTitle: 'Laptop Repair & Warranty Policy',
    mustMention: ['laptop', 'warranty'],
    mustNotMention: ['desktop']
  },
  {
    question: 'My desktop will not power on and I think the power supply failed. What should I do?',
    expectedSourceTitle: 'Desktop Repair & Warranty Policy',
    mustMention: ['desktop', 'power supply'],
    mustNotMention: ['laptop']
  }
];
