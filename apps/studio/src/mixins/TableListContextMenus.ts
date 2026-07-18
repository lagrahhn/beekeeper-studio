import { AppEvent } from "@/common/AppEvent";
import { IConnection } from "@/common/interfaces/IConnection";
import { DatabaseElement } from "@/lib/db/types";
import { ContextOption } from "@/plugins/BeekeeperPlugin";
import { DialectData } from "@shared/lib/dialects/models";

function disabled(...args: boolean[]) {
  return args.some((v) => v) ? 'disabled' : '';
}

export default {
  computed: {
    routineMenuOptions(): ContextOption[] {
      // HACK (@day): this stuff will be removed once we get write mode working for BQ
      const isBQClass = this.$store.getters.dialect === 'bigquery' ? 'disabled' : '';
      return [
        {
          name: this.$t('sidebar.context.copyName'),
          slug: 'copy-name',
          handler: this.routineMenuClick
        },
        {
          name: this.$t('common.hide'),
          slug: 'hide-entity',
          handler: ({ item }) => {
            this.trigger(AppEvent.toggleHideEntity, item, true)
          }
        },
        {
          type: 'divider',
        },
        {
          name: this.$t('sidebar.context.sqlCreate'),
          slug: 'sql-create',
          class: isBQClass,
          handler: this.routineMenuClick
        },
      ]
    },
    tableMenuOptions(): ContextOption[] {
      const dialect: DialectData = this.$store.getters.dialectData;
      const dialectName: string = this.$store.getters.dialect;
      const usedConfig: IConnection = this.$store.state.usedConfig;
      const t = this.$t.bind(this)
      const disabledTitle = (featureKey: string, isDisabled: boolean, isReadOnly: boolean): string => {
        if (isReadOnly) return t('sidebar.context.readOnly')
        if (isDisabled) return t('sidebar.context.unsupported', { feature: t(featureKey), dialect: dialectName })
        return ''
      }
      return [
        {
          name: t('sidebar.context.viewData'),
          slug: 'view-data',
          handler: ({ item }) => {
            this.$root.$emit(AppEvent.loadTable, { table: item })
          }
        },
        {
          name: t('sidebar.context.viewStructure'),
          slug: 'view-structure',
          handler: ({ item }) => {
            this.$root.$emit(AppEvent.openTableProperties, { table: item })
          }
        },
        {
          name: t('sidebar.context.exportToFile'),
          slug: 'export',
          class: disabled(dialect.disabledFeatures?.exportTable),
          title: disabledTitle('sidebar.context.feature.export', !!dialect.disabledFeatures?.exportTable, false),
          handler: ({ item }) => {
            this.trigger(AppEvent.beginExport, { table: item })
          }
        },
        {
          name: t('sidebar.context.importFromFile'),
          class: disabled(dialect.disabledFeatures?.importFromFile, usedConfig.readOnlyMode),
          title: disabledTitle('sidebar.context.feature.import', !!dialect.disabledFeatures?.importFromFile, usedConfig.readOnlyMode),
          slug: 'import',
          ultimate: true,
          handler: ({ item }) => {
            this.trigger(AppEvent.beginImport, { table: item })
          }
        },
        {
          type: 'divider'
        },
        {
          name: t('sidebar.context.copyName'),
          slug: 'copy-name',
          handler: ({ item }) => {
            this.$copyText(item.name)
          }
        },
        {
          name: t('common.hide'),
          slug: 'hide-entity',
          handler: ({ item }) => {
            this.trigger(AppEvent.toggleHideEntity, item, true)
          }
        },

        {
          type: 'divider'
        },
        {
          name: t('sidebar.context.sqlCreate'),
          slug: 'sql-create',
          class: disabled(dialect.disabledFeatures?.sqlCreate),
          title: disabledTitle('sidebar.context.feature.sqlCreate', !!dialect.disabledFeatures?.sqlCreate, false),
          handler: ({ item }) => {
            this.$root.$emit('loadTableCreate', item)
          }
        },
        {
          name: t('common.rename'),
          slug: 'rename',
          class: ({ item  }) => {
            if (item.entityType === 'table' && dialect.disabledFeatures?.alter?.renameTable) {
              return 'disabled'
            }
            if (item.entityType === 'view' && dialect.disabledFeatures?.alter?.renameView) {
              return 'disabled'
            }
            if (usedConfig.readOnlyMode) {
              return 'disabled'
            }
            return ''
          },
          title: ({ item }) => {
            if (usedConfig.readOnlyMode) return t('sidebar.context.readOnly')
            if (item.entityType === 'table' && dialect.disabledFeatures?.alter?.renameTable) {
              return t('sidebar.context.unsupported', { feature: t('sidebar.context.feature.rename'), dialect: dialectName })
            }
            if (item.entityType === 'view' && dialect.disabledFeatures?.alter?.renameView) {
              return t('sidebar.context.unsupported', { feature: t('sidebar.context.feature.rename'), dialect: dialectName })
            }
            return '';
          },
          handler: ({ item }) => {
            const type = item.entityType === 'table'
              ? DatabaseElement.TABLE
              : DatabaseElement.VIEW
            this.trigger(AppEvent.setDatabaseElementName, { type, item })
          }
        },
        {
          name: t('sidebar.context.drop'),
          slug: 'sql-drop',
          class: disabled(dialect.disabledFeatures?.dropTable, usedConfig.readOnlyMode),
          title: disabledTitle('sidebar.context.feature.drop', !!dialect.disabledFeatures?.dropTable, usedConfig.readOnlyMode),
          handler: ({ item }) => {
            this.$root.$emit(AppEvent.dropDatabaseElement, { item, action: 'drop' })
          }
        },
        {
          name: t('sidebar.context.truncate'),
          slug: 'sql-truncate',
          class: disabled(dialect.disabledFeatures?.truncateElement, usedConfig.readOnlyMode),
          title: disabledTitle('sidebar.context.feature.truncate', !!dialect.disabledFeatures?.truncateElement, usedConfig.readOnlyMode),
          handler: ({ item }) => {
            this.$root.$emit(AppEvent.dropDatabaseElement, { item, action: 'truncate' })
          }
        },
        {
          name: t('common.duplicate'),
          slug: 'sql-duplicate',
          class: disabled(dialect.disabledFeatures?.duplicateTable, usedConfig.readOnlyMode),
          title: disabledTitle('sidebar.context.feature.duplicate', !!dialect.disabledFeatures?.duplicateTable, usedConfig.readOnlyMode),
          handler: ({ item }) => {
            this.$root.$emit(AppEvent.duplicateDatabaseTable, { item, action: 'duplicate' })
          }
        },
      ]
    },
    schemaMenuOptions(): ContextOption[] {
      const dialect: DialectData = this.$store.getters.dialectData;
      const t = this.$t.bind(this)

      return [
        {
          name: t('common.hide'),
          slug: 'hide-schema',
          handler: ({ item }) => {
            this.trigger(AppEvent.toggleHideSchema, item, true)
          },
        },
        { type: 'divider' },
        {
          name: t('common.rename'),
          slug: 'rename',
          class: dialect.disabledFeatures?.alter?.renameSchema ? 'disabled' : '',
          handler: ({ item }) => this.trigger(AppEvent.setDatabaseElementName, { type: DatabaseElement.SCHEMA, item })
        },
        {
          name: t('sidebar.context.drop'),
          slug: 'sql-drop',
          disabled: disabled(dialect.disabledFeatures?.dropSchema),
          handler: ({ item }) => {
            this.$root.$emit(AppEvent.dropDatabaseElement, {item, action: 'drop'})
          }
        },
        {
          name: t('sidebar.context.truncate'),
          slug: 'sql-truncate',
          class: disabled(dialect.disabledFeatures?.truncateElement),
          handler: ({ item }) => {
            this.$root.$emit(AppEvent.dropDatabaseElement, {item, action: 'truncate'})
          }
        },
      ]
    }
  },
  methods: {
    routineMenuClick({ item, option }) {
      switch (option.slug) {
        case 'copy-name':
          return this.$copyText(item.name)
        case 'sql-create':
          return this.$root.$emit('loadRoutineCreate', item)
        default:
          break;
      }
    },
  }
}
