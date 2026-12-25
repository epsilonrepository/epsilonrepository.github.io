import { loadQuartzConfig, loadQuartzLayout } from "./quartz/plugins/loader/config-loader"
import { DateToggle } from "./quartz/plugins/date-toggle/index.js"

const config = await loadQuartzConfig()
const baseLayout = await loadQuartzLayout()

export default config
export const layout = await loadQuartzLayout({
  defaults: {
    left: [...baseLayout.defaults.left, DateToggle()],
  },
})