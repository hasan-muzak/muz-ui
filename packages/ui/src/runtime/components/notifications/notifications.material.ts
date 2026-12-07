import { tv } from '../../utils/tv'

/**
 * Material 3 notifications: a list of three-line items with a leading icon in a circle, as
 * the spec's lists, in a popover or on the page. An unread one has a dot and a stronger title;
 * an opened one fills the box, with a button back as a top app bar has.
 */
export const notificationsMaterial = tv({
  slots: {
    root: 'flex min-h-0 w-[26rem] max-w-full max-h-[34rem] flex-col overflow-hidden text-start text-on-surface',
    trigger: 'relative inline-flex',
    // At the top end of the bell, as on a rail: over the corner of the icon, not on it.
    triggerBadge: 'pointer-events-none absolute start-[calc(50%+0.25rem)] top-0.5 rtl:start-auto rtl:end-[calc(50%+0.25rem)]',
    // The box brings its own surface and scrolls itself.
    popover: 'w-auto max-w-[calc(100vw-1rem)]',
    popoverBody: 'flex flex-col overflow-hidden p-0',
    header: 'flex min-h-14 shrink-0 items-center gap-1 ps-4 pe-2',
    back: '-ms-2 rtl:[&_[data-mz-icon]]:-scale-x-100',
    title: 'min-w-0 grow truncate text-sm/5 font-medium',
    actions: 'flex shrink-0 items-center gap-1',
    // Its line runs from edge to edge, as a divider of the box; the tabs line up with the title.
    tabs: 'shrink-0',
    tabsList: 'ps-1',
    tabsActions: 'pe-2',
    body: 'relative min-h-0 grow overflow-y-auto overscroll-contain',
    // Over the top edge of what scrolls.
    progress: 'absolute inset-x-0 z-10 -mt-1',
    list: 'm-0 flex list-none flex-col p-0',
    item: [
      'group/item relative flex w-full cursor-pointer gap-3 px-4 py-3 text-start outline-none transition-colors motion-150',
      'focus-ring [--mz-focus-ring-offset:-2px] hover:bg-row-hover active:bg-row-pressed',
    ],
    leading: 'flex size-10 shrink-0 items-center justify-center overflow-hidden rounded-pill bg-tone-container text-on-tone-container [--mz-icon-size:1.25rem]',
    leadingSymbol: '',
    avatar: 'shrink-0',
    text: 'flex min-w-0 grow flex-col gap-0.5',
    meta: 'flex min-w-0 items-center gap-1 pe-4 text-[0.6875rem]/4 text-on-surface-variant',
    category: 'truncate',
    time: 'shrink-0',
    itemTitle: 'text-sm/5 text-on-surface group-data-unread/item:font-medium',
    description: 'line-clamp-2 text-sm/5 text-on-surface-variant',
    dot: 'absolute end-4 top-4.5 size-2 rounded-pill bg-tone forced-colors:bg-[Highlight]',
    footer: 'px-4 pt-2 pb-4 text-center text-sm/5 text-on-surface-variant',
    empty: 'flex flex-col items-center gap-2 px-6 py-12 text-center text-sm/5 text-on-surface-variant [--mz-icon-size:2rem]',
    emptySymbol: '',
    skeleton: 'flex gap-3 px-4 py-3',
    skeletonAvatar: 'size-10',
    skeletonLines: 'flex grow flex-col gap-2 pt-1',
    skeletonMeta: 'h-3 w-1/3',
    skeletonTitle: 'h-3.5 w-3/4',
    skeletonText: 'h-3 w-full',
    detail: 'flex animate-slide-in flex-col gap-3 px-4 pt-1 pb-5 [--mz-slide-x:1.5rem] rtl:[--mz-slide-x:-1.5rem]',
    detailHead: 'flex items-center gap-3',
    detailTitle: 'text-sm/5 font-medium text-on-surface',
    detailBody: 'text-sm/5 whitespace-pre-line text-on-surface-variant',
    detailActions: 'flex flex-wrap gap-2 pt-1',
  },
  variants: {
    // On the page it brings its own surface; in a popover the popover has one.
    inline: {
      true: { root: 'rounded-md border border-outline-variant bg-surface-container-low' },
    },
    // Back to the list, the list comes from the other side.
    back: {
      true: { list: 'animate-slide-in [--mz-slide-x:-1.5rem] rtl:[--mz-slide-x:1.5rem]' },
    },
  },
})

export type NotificationsUi = ReturnType<typeof notificationsMaterial>
