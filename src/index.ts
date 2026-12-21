import type { QuartzTransformerPlugin } from "@quartz-community/types"
import themeCss from "./styles/theme.css"

export const ObsidianTheme: QuartzTransformerPlugin = () => ({
  name: "ObsidianTheme",
  markdownPlugins() {
    return []
  },
  externalResources() {
    return { css: [{ content: themeCss, inline: true }] }
  },
})

export default ObsidianTheme