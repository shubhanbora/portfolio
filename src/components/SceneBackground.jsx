import { SylvaLivingWorldScene } from '@designcodeio/threeui'
import '@designcodeio/threeui/style.css'

/* Kept in its own module so App can lazy-load it: the scene inlines all of
   Three.js (~800 KB), and splitting it out lets the page itself paint and
   become interactive long before the background chunk arrives. */
export default function SceneBackground() {
  return <SylvaLivingWorldScene variant="living-green" />
}
