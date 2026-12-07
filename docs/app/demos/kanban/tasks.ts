import type { KanbanColumn } from '@badelellc/ui'

/** A small sprint board, shared by the demos. */
export function sprint(): KanbanColumn[] {
  return [
    {
      key: 'todo',
      title: 'To do',
      color: 'neutral',
      items: [
        {
          id: 1,
          title: 'Billing page',
          description: 'Invoices, payment method and the plan in one place.',
          tags: ['Web'],
          avatar: 'Ada Lovelace',
        },
        {
          id: 2,
          title: 'Rate limit the API',
          tags: [
            { label: 'Security', color: 'error' },
          ],
        },
        {
          id: 3,
          title: 'Empty states',
          tags: ['Design'],
          avatar: 'Grace Hopper',
        },
      ],
    },
    {
      key: 'doing',
      title: 'In progress',
      color: 'info',
      limit: 2,
      items: [
        {
          id: 4,
          title: 'Search',
          description: 'Find projects, people and settings from anywhere.',
          tags: ['Web', 'API'],
          avatar: 'Alan Turing',
        },
        {
          id: 5,
          title: 'Audit log export',
          tags: ['API'],
        },
      ],
    },
    {
      key: 'review',
      title: 'In review',
      color: 'warning',
      items: [
        {
          id: 6,
          title: 'Dark mode charts',
          tags: ['Design'],
          avatar: 'Ada Lovelace',
        },
      ],
    },
    {
      key: 'done',
      title: 'Done',
      color: 'success',
      items: [],
    },
  ]
}
