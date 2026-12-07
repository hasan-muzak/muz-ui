/** Visitors of a week, from where they came to what they did. */
export const visitors = [
  { source: 'Search', target: 'Landing page', value: 4200 },
  { source: 'Social', target: 'Landing page', value: 1800 },
  { source: 'Email', target: 'Pricing', value: 900 },
  { source: 'Search', target: 'Docs', value: 2100 },
  { source: 'Landing page', target: 'Pricing', value: 2600 },
  { source: 'Landing page', target: 'Left', value: 3400 },
  { source: 'Docs', target: 'Pricing', value: 700 },
  { source: 'Docs', target: 'Left', value: 1400 },
  { source: 'Pricing', target: 'Signed up', value: 1500 },
  { source: 'Pricing', target: 'Left', value: 2700 },
]

/** A month's money, in dollars: what comes in and where it goes. */
export const budget = {
  nodes: [
    { key: 'salary', label: 'Salary', color: 'success' as const },
    { key: 'freelance', label: 'Freelance', color: 'success' as const },
    { key: 'income', label: 'Income', color: 2 as const },
    { key: 'home', label: 'Home', color: 3 as const },
    { key: 'food', label: 'Food', color: 4 as const },
    { key: 'savings', label: 'Savings', color: 5 as const },
    { key: 'rent', label: 'Rent' },
    { key: 'bills', label: 'Bills' },
  ],
  links: [
    { source: 'salary', target: 'income', value: 5200 },
    { source: 'freelance', target: 'income', value: 1300 },
    { source: 'income', target: 'home', value: 2600 },
    { source: 'income', target: 'food', value: 900 },
    { source: 'income', target: 'savings', value: 3000 },
    { source: 'home', target: 'rent', value: 2100 },
    { source: 'home', target: 'bills', value: 500 },
  ],
}
