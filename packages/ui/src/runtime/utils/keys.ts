export type KeyPlatform = 'mac' | 'other'

interface Key {
  /** Read by a screen reader. */
  name: string
  /** On the key, where it has no icon. The name when not set. */
  text?: string
  icon?: string
}

const KEYS = {
  command: { name: 'Command', text: 'Cmd', icon: 'keyboard_command_key' },
  option: { name: 'Option', icon: 'keyboard_option_key' },
  control: { name: 'Control', text: 'Ctrl', icon: 'keyboard_control_key' },
  alt: { name: 'Alt' },
  windows: { name: 'Windows', text: 'Win' },
  shift: { name: 'Shift', icon: 'shift' },
  capslock: { name: 'Caps Lock', text: 'Caps', icon: 'keyboard_capslock' },
  enter: { name: 'Enter', icon: 'keyboard_return' },
  tab: { name: 'Tab', icon: 'keyboard_tab' },
  backspace: { name: 'Backspace', icon: 'backspace' },
  space: { name: 'Space', icon: 'space_bar' },
  up: { name: 'Up', icon: 'arrow_upward' },
  down: { name: 'Down', icon: 'arrow_downward' },
  left: { name: 'Left', icon: 'arrow_back' },
  right: { name: 'Right', icon: 'arrow_forward' },
  escape: { name: 'Escape', text: 'Esc' },
  delete: { name: 'Delete', text: 'Del' },
  insert: { name: 'Insert', text: 'Ins' },
  home: { name: 'Home' },
  end: { name: 'End' },
  pageup: { name: 'Page Up', text: 'PgUp' },
  pagedown: { name: 'Page Down', text: 'PgDn' },
  plus: { name: 'Plus', text: '+' },
} satisfies Record<string, Key>

/** A key with a name of its own. The others are what is written on them. */
export type KeyName = keyof typeof KEYS

const ALIASES: Record<string, KeyName> = {
  'cmd': 'command',
  '⌘': 'command',
  'opt': 'option',
  '⌥': 'option',
  'ctrl': 'control',
  '⌃': 'control',
  'win': 'windows',
  '⇧': 'shift',
  'caps': 'capslock',
  '⇪': 'capslock',
  'return': 'enter',
  '⏎': 'enter',
  '↵': 'enter',
  '⇥': 'tab',
  '⌫': 'backspace',
  ' ': 'space',
  '↑': 'up',
  '↓': 'down',
  '←': 'left',
  '→': 'right',
  'arrowup': 'up',
  'arrowdown': 'down',
  'arrowleft': 'left',
  'arrowright': 'right',
  'esc': 'escape',
  'del': 'delete',
  'ins': 'insert',
  'pgup': 'pageup',
  'pgdn': 'pagedown',
}

/** `ctrl+shift+p` → its three keys. `ctrl++` ends with the plus key. */
export function splitKeys(keys: string | readonly string[]): readonly string[] {
  return typeof keys === 'string'
    ? keys.split(/\+(?=.)/).map(key => key.trim() || key)
    : keys
}

/** What is on a key of this keyboard. `mod` and `meta` are another key on a Mac, and `alt` has another name there. */
export function readKey(key: string, platform: KeyPlatform): Key & { id: string } {
  const lower = key.toLowerCase()
  const mac = platform === 'mac'
  const id = lower === 'mod'
    ? mac ? 'command' : 'control'
    : lower === 'meta'
      ? mac ? 'command' : 'windows'
      : lower === 'alt' && mac
        ? 'option'
        : ALIASES[lower] ?? lower
  if (!Object.hasOwn(KEYS, id)) {
    return {
      id,
      name: key.length === 1
        ? key.toUpperCase()
        : key,
    }
  }
  const found: Key = KEYS[id as KeyName]
  // Only a Mac has the sign on it. Elsewhere it says Ctrl.
  return id === 'control' && !mac
    ? { id, name: found.name, text: found.text }
    : { id, ...found }
}

/** Only in the browser. */
export function currentPlatform(): KeyPlatform {
  return /Mac|iPhone|iPad|iPod/.test(navigator.platform || navigator.userAgent)
    ? 'mac'
    : 'other'
}
