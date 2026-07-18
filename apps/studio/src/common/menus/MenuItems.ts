import { IMenuActionHandler } from '@/common/interfaces/IMenuActionHandler';
import { DevLicenseState } from '@/lib/license';
import { IPlatformInfo } from '../IPlatformInfo';
import { IGroupedUserSettings } from '../transport/TransportUserSetting';
import { t } from '@/common/i18n';


export function menuItems(actionHandler: IMenuActionHandler, settings: IGroupedUserSettings, platformInfo: IPlatformInfo) {
  return {
    upgradeModal: (label: string) => {
      return {
        id: `upgrade-${label}`,
        label: label,
        click: actionHandler.upgradeModal
      }
    },
    quit: {
      id: 'quit',
      label: platformInfo.isMac ? t('menu.quit') : t('menu.exit'),
      accelerator: platformInfo.isMac ? 'CommandOrControl+Q' : undefined,
      click: actionHandler.quit
    },
    undo: {
      id: 'undo',
      label: t('menu.undo'),
      // Displayed only — the focused editor (CodeMirror, text inputs)
      // handles the shortcut itself. Registering it would fire an extra
      // webContents.undo() per keypress, undoing 2-3 steps at once.
      accelerator: "CommandOrControl+Z",
      click: actionHandler.undo,
      registerAccelerator: false,
      role: 'undo',
    },
    redo: {
      id: "redo",
      label: t('menu.redo'),
      accelerator: platformInfo.isWindows ? 'Ctrl+Y' : 'Shift+CommandOrControl+Z',
      click: actionHandler.redo,
      registerAccelerator: false,
      role: 'redo',
    },
    cut: {
      id: 'cut',
      label: t('menu.cut'),
      accelerator: 'CommandOrControl+X',
      click: actionHandler.cut,
      registerAccelerator: false,
      role: 'cut',
    },
    copy: {
      id: 'copy',
      label: t('menu.copy'),
      accelerator: 'CommandOrControl+C',
      click: actionHandler.copy,
      registerAccelerator: false,
      role: 'copy',
    },
    paste: {
      id: 'paste',
      label: t('menu.paste'),
      accelerator: 'CommandOrControl+V',
      click: actionHandler.paste,
      registerAccelerator: false,
      role: 'paste',
    },
    pasteAsNewRows: {
      id: 'paste-as-new-rows',
      label: t('menu.pasteAsNewRows'),
      // Displayed only — the shortcut is handled by the table grid's own
      // keymap so it stays scoped to the table and doesn't fire elsewhere
      // (e.g. plain-text paste in the query editor).
      accelerator: 'CommandOrControl+Shift+V',
      registerAccelerator: false,
      click: actionHandler.pasteAsNewRows,
    },

    selectAll: {
      id: 'select-all',
      label: t('menu.selectAll'),
      accelerator: 'CommandOrControl+A',
      click: actionHandler.selectAll,
      role: 'selectAll',
    },
    // view
    zoomreset: {
      id: 'zoom-reset',
      label: t('menu.zoomReset'),
      accelerator: "CommandOrControl+0",
      click: actionHandler.zoomreset
    },
    zoomin: {
      id: 'zoom-in',
      label: t('menu.zoomIn'),
      accelerator: 'CommandOrControl+=',
      click: actionHandler.zoomin
    },
    zoominNumpad: {
      id: 'zoom-in-numpad',
      label: t('menu.zoomInNumpad'),
      accelerator: 'CommandOrControl+numadd',
      click: actionHandler.zoomin,
      visible: false,
    },
    zoomout: {
      id: 'zoom-out',
      label: t('menu.zoomOut'),
      accelerator: "CommandOrControl+-",
      click: actionHandler.zoomout
    },
    zoomoutNumpad: {
      id: 'zoom-out-numpad',
      label: t('menu.zoomOutNumpad'),
      accelerator: 'CommandOrControl+numsub',
      click: actionHandler.zoomout,
      visible: false,
    },
    editorFontSizeReset: {
      id: 'editor-font-size-reset',
      label: t('menu.editorFontSizeReset'),
      click: actionHandler.editorFontSizeReset
    },
    editorFontSizeIncrease: {
      id: 'editor-font-size-increase',
      label: t('menu.editorFontSizeIncrease'),
      accelerator: platformInfo.isMac ? "Command+Shift+." : "Ctrl+Shift+.",
      click: actionHandler.editorFontSizeIncrease
    },
    editorFontSizeDecrease: {
      id: 'editor-font-size-decrease',
      label: t('menu.editorFontSizeDecrease'),
      accelerator: platformInfo.isMac ? "Command+Shift+," : "Ctrl+Shift+,",
      click: actionHandler.editorFontSizeDecrease
    },
    fullscreen: {
      id: 'fullscreen',
      label: t('menu.fullscreen'),
      accelerator: platformInfo.isMac ? 'Command+Control+F' : 'F11',
      click: actionHandler.fullscreen
    },
    // help
    about: {
      id: 'about',
      label: t('menu.about'),
      click: actionHandler.about,
      role: 'about',
    },
    devtools: {
      id: 'dev-tools',
      label: t('menu.devtools'),
      nonNativeMacOSRole: true,
      click: actionHandler.devtools
    },
    restart: {
      id: 'restart',
      label: t('menu.restart'),
      click: actionHandler.restart
    },
    checkForUpdate: {
      id: 'updatecheck',
      label: t('menu.checkForUpdate'),
      click: actionHandler.checkForUpdates
    },
    opendocs : {
      id: 'opendocs',
      label: t('menu.documentation'),
      click: actionHandler.opendocs
    },
    support: {
      id: 'contactSupport',
      label: t('menu.contactSupport'),
      click: actionHandler.contactSupport
    },
    gettingStartedGuide: {
      id: 'gettingStartedGuide',
      label: t('menu.gettingStartedGuide'),
      click: actionHandler.openGettingStarted
    },
    reload: {
      id: 'reload-window',
      label: t('menu.reload'),
      accelerator: "CommandOrControl+Shift+R",
      click: actionHandler.reload
    },
    newWindow: {
      id: 'new-window',
      label: t('menu.newWindow'),
      accelerator: "CommandOrControl+Shift+N",
      click: actionHandler.newWindow
    },
    addBeekeeper: {
      id: 'add-beekeeper',
      label: t('menu.addBeekeeper'),
      click: actionHandler.addBeekeeper
    },
    newTab: {
      id: "new-query-menu",
      label: t('menu.newTab'),
      accelerator: "CommandOrControl+T",
      click: actionHandler.newQuery,
      enabled: false,
    },
    closeTab: {
      id: 'close-tab',
      label: t('menu.closeTab'),
      accelerator: "CommandOrControl+W",
      click: actionHandler.closeTab,
      registerAccelerator: false,
      enabled: false,
    },
    importSqlFiles: {
      id: 'import-sql-files',
      label: t('menu.importSqlFiles'),
      accelerator: "CommandOrControl+I",
      click: actionHandler.importSqlFiles,
      showWhenConnected: true,
      enabled: false,
    },
    quickSearch: {
      id: 'go-to',
      label: t('menu.quickSearch'),
      accelerator: "CommandOrControl+P",
      registerAccelerator: false,
      click: actionHandler.quickSearch,
      enabled: false,
    },
    disconnect: {
      id: 'disconnect',
      label: t('menu.disconnect'),
      accelerator: "Shift+CommandOrControl+Q",
      click: actionHandler.disconnect,
      enabled: false,
    },
    primarySidebarToggle: {
      id: 'menu-toggle-sidebar',
      label: t('menu.togglePrimarySidebar'),
      accelerator: platformInfo.isMac? "CommandOrControl+B" : "Alt+S",
      click: actionHandler.togglePrimarySidebar,
      enabled: false,
    },
    secondarySidebarToggle: {
      id: 'menu-secondary-sidebar',
      label: t('menu.toggleSecondarySidebar'),
      // accelerator: "Alt+S",
      click: actionHandler.toggleSecondarySidebar,
      enabled: false,
    },
    privacyModeToggle: {
      id: 'privacy-mode-toggle',
      label: t('menu.togglePrivacyMode'),
      click: actionHandler.togglePrivacyMode,
      checked: settings?.privacyMode?.value
    },
    themeToggle: {
      id: "theme-toggle-menu",
      label: t('menu.theme'),
      submenu: [
        {
          type: 'radio',
          label: t('menu.themeSystem'),
          click: actionHandler.switchTheme,
          checked: settings?.theme?.value === 'system'
        },
        {
          type: "radio",
          label: t('menu.themeLight'),
          click: actionHandler.switchTheme,
          checked: settings?.theme?.value === 'light'
        },
        {
          type: 'radio',
          label: t('menu.themeDark'),
          click: actionHandler.switchTheme,
          checked: settings?.theme?.value === 'dark'
        },
        {
          type: 'radio',
          label: t('menu.themeSolarized'),
          click: actionHandler.switchTheme,
          checked: settings?.theme?.value === 'solarized'
        },
        {
          type: 'radio',
          label: t('menu.themeSolarizedDark'),
          click: actionHandler.switchTheme,
          checked: settings?.theme?.value === 'solarized-dark'
        }
      ]
    },
    enterLicense: {
      id: 'enter-license',
      label: t('menu.manageLicenseKeys'),
      click: actionHandler.enterLicense,

    },
    backupDatabase: {
      id: 'backup-database',
      label: t('menu.backupDatabase'),
      click: actionHandler.backupDatabase,
      enabled: false,
    },
    restoreDatabase: {
      id: 'restore-database',
      label: t('menu.restoreDatabase'),
      click: actionHandler.restoreDatabase,
      enabled: false,
    },
    exportTables: {
      id: 'export-tables',
      label: t('menu.exportData'),
      click: actionHandler.exportTables,
      enabled: false,
    },
    updatePin: {
      id: 'update-pin',
      label: t('menu.updatePin'),
      click: actionHandler.updatePin,
    },
    minimalModeToggle: {
      id: "minimal-mode-toggle",
      label: t('menu.toggleMinimalMode'),
      click: actionHandler.toggleMinimalMode,
    },
    simulatePlatform: {
      id: "simulate-platform",
      label: t('menu.simulatePlatform'),
      submenu: [
        {
          type: 'radio',
          label: t('menu.simulatePlatformNone'),
          checked: true,
          click: (item, win) => actionHandler.simulatePlatform(item, win, 'none'),
        },
        {
          type: 'radio',
          label: t('menu.simulatePlatformSnap'),
          click: (item, win) => actionHandler.simulatePlatform(item, win, 'snap'),
        },
        {
          type: 'radio',
          label: t('menu.simulatePlatformFlatpak'),
          click: (item, win) => actionHandler.simulatePlatform(item, win, 'flatpak'),
        },
      ],
    },
    licenseState: {
      id: "license-state",
      label: t('menu.switchLicenseState'),
      submenu: [
        { label: t('menu.licenseBeware') },
        {
          label: t('menu.licenseFirstInstall'),
          click: (item, win) => actionHandler.switchLicenseState(item, win, DevLicenseState.firstInstall),
        },
        {
          label: t('menu.licenseOnTrial'),
          click: (item, win) => actionHandler.switchLicenseState(item, win, DevLicenseState.onTrial),
        },
        {
          label: t('menu.licenseTrialExpired'),
          click: (item, win) => actionHandler.switchLicenseState(item, win, DevLicenseState.trialExpired),
        },
        {
          label: t('menu.licenseActivePaid'),
          click: (item, win) => actionHandler.switchLicenseState(item, win, DevLicenseState.activePaidLicense),
        },
        {
          label: t('menu.licenseExpiredLifetimeCoversThis'),
          click: (item, win) => actionHandler.switchLicenseState(item, win, DevLicenseState.expiredLifetimeCoversThisVersion),
        },
        {
          label: t('menu.licenseExpiredLifetimeCoversEarlier'),
          click: (item, win) => actionHandler.switchLicenseState(item, win, DevLicenseState.expiredLifetimeCoversEarlierVersion),
        },
      ],
    },
    toggleBeta: {
      id: "toggle-beta",
      label: t('menu.releaseChannel'),
      submenu: [
        {
          type: 'radio',
          label: t('menu.channelStable'),
          click: actionHandler.toggleBeta,
          checked: settings?.useBeta?.value == false
        },
        {
          type: 'radio',
          label: t('menu.channelBeta'),
          click: actionHandler.toggleBeta,
          checked: settings?.useBeta?.value == true
        }
      ]
    },
    managePlugins: {
      id: 'manage-plugins',
      label: t('menu.managePlugins'),
      click: actionHandler.managePlugins,
    },
    keyboardShortcuts: {
      id: 'keyboard-shortcuts',
      label: t('menu.keyboardShortcuts'),
      click: actionHandler.keyboardShortcuts,
    },
  }
}
