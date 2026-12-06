import type { PropType } from 'vue'
import type { AuthLogoArt } from '../components/auth/logos'
import type { LandingLogo as Logo } from './landing'
import { defineComponent, h } from 'vue'
import { AuthLogo } from '../components/auth/providers'
import { BRAND_LOGOS } from './landing'

/**
 * A logo of a block: one we ship by name, the app's SVG, or a picture. Decorative; the link or
 * text around it says the name. Drawn by `MAuth`'s logo, so ids in it are unique per instance.
 */
export default defineComponent({
  name: 'LandingLogo',
  props: {
    logo: {
      type: [String, Object] as PropType<Logo>,
      default: undefined,
    },
    src: { type: String, default: undefined },
    /** Material Symbols icon, when there is no logo. */
    icon: { type: String, default: undefined },
  },
  setup(props) {
    return () => {
      const logo = props.logo
      const art: AuthLogoArt | string | undefined = typeof logo === 'string' && BRAND_LOGOS[logo]
        ? BRAND_LOGOS[logo]
        : logo
      return h(AuthLogo, {
        provider: {
          id: typeof art === 'string'
            ? art
            : '',
          label: '',
          logo: art,
          src: props.src,
          icon: props.icon,
        },
      })
    }
  },
})
