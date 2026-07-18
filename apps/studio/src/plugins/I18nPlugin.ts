import Vue from 'vue'
import VueI18n from 'vue-i18n'
import { locale, zhCN } from '@/common/i18n'

Vue.use(VueI18n)

export const i18n = new VueI18n({
  locale,
  fallbackLocale: locale,
  silentTranslationWarn: true,
  messages: {
    [locale]: zhCN as VueI18n.LocaleMessages,
  },
})

export default {
  install(_Vue: typeof Vue) {
    // i18n is passed to the root Vue instance; this plugin is a no-op marker
  },
}
