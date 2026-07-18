export interface PlatformWarning {
  /** Key on $config to check (e.g. 'isSnap', 'isFlatpak') */
  configKey: string
  /** Optional $config key that must be falsy for the warning to show */
  unless?: string
  /** i18n key for the warning message */
  messageKey: string
  link?: string
  /** i18n key for link text; falls back to common.readMore */
  linkTextKey?: string
}

/**
 * Platform-specific warnings keyed by location in the UI.
 * The PlatformWarning component filters these at render time
 * based on the current platform config.
 */
export const platformWarnings: Record<string, PlatformWarning[]> = {
  'database-file': [
    {
      configKey: 'isSnap',
      messageKey: 'connection.platform.snapDbFile',
      link: 'https://docs.beekeeperstudio.io/support/troubleshooting/#i-get-permission-denied-when-trying-to-access-a-database-on-an-external-drive',
      linkTextKey: 'connection.action.learnMore',
    },
    {
      configKey: 'isFlatpak',
      messageKey: 'connection.platform.flatpakDbFile',
      link: 'https://docs.beekeeperstudio.io/installation/linux/#flatpak',
      linkTextKey: 'connection.action.learnMore',
    },
  ],
  'ssh-agent': [
    {
      configKey: 'isSnap',
      messageKey: 'connection.platform.snapSshAgent',
      link: 'https://docs.beekeeperstudio.io/installation/linux/#ssh-key-access-for-the-snap',
      linkTextKey: 'connection.action.learnMore',
    },
  ],
  'ssh-keyfile': [
    {
      configKey: 'isSnap',
      unless: 'snapSshPlug',
      messageKey: 'connection.platform.snapSshKeyfile',
      link: 'https://docs.beekeeperstudio.io/installation/linux/#ssh-key-access-for-the-snap',
      linkTextKey: 'connection.action.learnMore',
    },
  ],
}
