# Hide paid prompts

Branch: `feature/hide-paid-prompts` (from `feature/zh-cn-i18n`)

## Goal

Remove upgrade nags that interrupt normal use on this personal fork. License gates stay intact — Ultimate features are not unlocked.

## Switch

`apps/studio/src/common/hidePaidPrompts.ts` → `HIDE_PAID_PROMPTS = true`  
Exposed as `Vue.prototype.$hidePaidPrompts` in the renderer.

## Hidden when enabled

- Periodic upsell toast (`NotificationManager`)
- Free-trial sticky toast (`App.vue`)
- Tab-bar **Upgrade** button (`CoreTabs`)
- Connection-page marketing pitch
- Stars icons on menus/labels (context menu, table menus, query editor, import, folders, etc.)

## Not changed

- `isCommunity` / `isUltimate` feature gates
- Upgrade panels that replace locked feature tabs
- Help → Manage License Keys
- License expired modals (real license state)
