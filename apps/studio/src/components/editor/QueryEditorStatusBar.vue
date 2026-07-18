<template>
  <statusbar
    :active="active"
    :class="{ 'empty': !results || results.length === 0, 'query-meta': true }"
  >
    <slot name="left-actions" />
    <template v-if="results?.length > 0">
      <div
        id="query-editor-statusbar"
        class="truncate statusbar-info"
        v-hotkey="keymap"
      >
        <span
          v-show="results?.length > 1"
          class="statusbar-item result-selector"
          :title="$t('editor.status.results')"
        >
          <div
            class="select-wrap"
            v-tooltip="{ content: $t('editor.status.moreResultsHint'), placement: 'top', show: showHint, trigger: 'manual', classes: ['tooltip-info'] }"
          >
            <select
              name="resultSelector"
              id="resultSelector"
              @change="selectedResult = parseInt($event.target.value)"
              class="form-control"
              @mouseover="showSwitch = editing && changesCount > 0"
              @mouseleave="showSwitch = false"
              :disabled="editing && changesCount > 0"
              v-tooltip="{ content: $t('editor.status.switchResultsHint'), trigger: 'manual', show: showSwitch }"
            >
              <option
                v-for="(resultOption, index) in results"
                :selected="value == index"
                :key="index"
                :value="index"
              >
                {{ $t('editor.status.resultOption', { n: index + 1, rows: shortNum(resultOption.rows.length, 0) }) }}
              </option>
            </select>
          </div>
        </span>
        <div
          class="statusbar-item row-counts"
          v-if="rowCount > 0"
          v-tooltip="rowCountTooltip"
        >
          <i class="material-icons">list_alt</i>
          <span class="num-rows">{{ rowCount }}</span>
          <span
            class="truncated-rows"
            v-if="result && result.truncated"
          >/&nbsp;{{ result.totalRowCount }}</span>
        </div>
        <div
          class="statusbar-item affected-rows"
          v-if="affectedRowsText"
          :title="$t('editor.status.affectedTitle', { n: affectedRowsText })"
        >
          <i class="material-icons">clear_all</i>
          <span>{{ $t('editor.status.affected', { n: affectedRowsText }) }}</span>
        </div>
        <span
          class="statusbar-item execute-time "
          v-if="executeTimeText"
          :title="executionTimeTitle"
        >
          <i class="material-icons">update</i>
          <span>{{ executeTimeText }}</span>
        </span>
      </div>
    </template>
    <template v-else>
      <span class="empty">{{ $t('editor.status.noData') }}</span>
      <span
        class="statusbar-item execute-time"
        v-if="this.elapsedTime > 1"
      >
        <i class="material-icons">access_time</i>
        <span>{{ elapsedTimeText }}</span>
      </span>
    </template>
    <span class="expand" />
    <x-button
      v-if="canEdit && editing && changesCount > 0"
      class="btn btn-flat"
      @click.prevent="discardChanges"
    >
      {{ $t('editor.status.reset') }}
    </x-button>
    <x-buttons v-if="canEdit && editing && changesCount > 0" class="pending-changes">
      <x-button
        class="btn btn-primary btn-badge btn-icon"
        @click.prevent="saveChanges"
        v-tooltip="$t('editor.status.applyTooltip', { changes: changesString })"
      >
        <span
          class="badge"
        >
          <small>{{ changesCount }}</small>
        </span>
        <span>{{ $t('editor.status.apply') }}</span>
      </x-button>
      <x-button
        class="btn btn-primary"
        menu
      >
        <i class="material-icons">arrow_drop_down</i>
        <x-menu>
          <x-menuitem @click.prevent="saveChanges">
            <x-label>{{ $t('editor.status.apply') }}</x-label>
            <!-- TODO (@day): Keyboard shortcut?? -->
          </x-menuitem>
          <x-menuitem @click.prevent="copyToSql">
            <x-label>{{ $t('editor.status.copyToSql') }}</x-label>
          </x-menuitem>
        </x-menu>
      </x-button>
    </x-buttons>
    <span
      v-tooltip="editButtonTooltip"
    >
      <x-button
        v-if="canEdit && !editing"
        :disabled="results?.length === 0 || !resultEditable || usedConfig.readOnlyMode"
        class="btn btn-flat btn-icon"
        id="edit-data-btn"
        @click.prevent="editResults"
      >
        <i class="material-icons">edit</i>
        {{ $t('editor.status.editData') }}
      </x-button>
    </span>
    <x-button
      v-if="canEdit && editing && changesCount <= 0"
      class="btn btn-flat"
      @click.prevent="stopEditing"
    >
      {{ $t('editor.status.stopEditing') }}
    </x-button>
    <x-button
      class="btn btn-flat btn-icon end"
      :disabled="results?.length === 0"
      menu
    >
      {{ $t('editor.status.download') }} <i class="material-icons">arrow_drop_down</i>
      <x-menu>
        <x-menuitem @click.prevent="download('csv')">
          <x-label>{{ $t('editor.status.downloadCsv') }}</x-label>
        </x-menuitem>
        <x-menuitem @click.prevent="download('xlsx')">
          <x-label>{{ $t('editor.status.downloadExcel') }}</x-label>
        </x-menuitem>
        <x-menuitem @click.prevent="download('json')">
          <x-label>{{ $t('editor.status.downloadJson') }}</x-label>
        </x-menuitem>
        <x-menuitem @click.prevent="download('md')">
          <x-label>{{ $t('editor.status.downloadMarkdown') }}</x-label>
        </x-menuitem>
        <span
          v-if="dialect !== 'mongodb'"
          v-tooltip="{
            content: downloadFullTooltip
          }"
        >
          <x-menuitem
            @click.prevent="$event => submitCurrentQueryToFile()"
            :disabled="!(result && result.truncated)"
          >
            <x-label>{{ $t('editor.status.downloadFull') }}</x-label>
            <i
              v-if="$store.getters.isCommunity && !$hidePaidPrompts"
              class="material-icons menu-icon"
            >stars</i>
          </x-menuitem>
        </span>
        <hr>
        <x-menuitem
          :title="$t('editor.status.largeResultWarning')"
          @click.prevent="copyToClipboard"
        >
          <x-label>{{ $t('editor.status.copyTsv') }}</x-label>
        </x-menuitem>
        <x-menuitem
          :title="$t('editor.status.largeResultWarning')"
          @click.prevent="copyToClipboardJson"
        >
          <x-label>{{ $t('editor.status.copyJson') }}</x-label>
        </x-menuitem>
        <x-menuitem
          :title="$t('editor.status.largeResultWarning')"
          @click.prevent="copyToClipboardMarkdown"
        >
          <x-label>{{ $t('editor.status.copyMarkdown') }}</x-label>
        </x-menuitem>
      </x-menu>
    </x-button>
    <x-button
      class="actions-btn btn btn-flat settings-btn"
      menu
    >
      <i class="material-icons">settings</i>
      <i class="material-icons">arrow_drop_down</i>
      <x-menu>
        <x-menuitem disabled togglable>
          <x-label>{{ $t('editor.status.editorKeymap') }}</x-label>
        </x-menuitem>
        <x-menuitem
          :key="t.value"
          v-for="t in keymapTypes"
          togglable
          :toggled="t.value === userKeymap"
          @click.prevent="userKeymap = t.value"
        >
          <x-label>{{ t.name }}</x-label>
        </x-menuitem>
        <x-menuitem
          togglable
          :toggled="wrapText"
          @click.prevent="$emit('wrap-text')"
        >
          <x-label class="flex-between">
            {{ $t('editor.status.wrapText') }}
          </x-label>
        </x-menuitem>
      </x-menu>
    </x-button>
  </statusbar>
</template>
<script>
import humanizeDuration from 'humanize-duration';
import Statusbar from '../common/StatusBar.vue';
import { mapState, mapGetters } from 'vuex';
import { AppEvent } from '@/common/AppEvent';
import formatSeconds from "@/lib/time/formatSeconds";

const shortEnglishHumanizer = humanizeDuration.humanizer({
  language: "shortEn",
  languages: {
    shortEn: {
      y: () => "y",
      mo: () => "mo",
      w: () => "w",
      d: () => "d",
      h: () => "h",
      m: () => "m",
      s: () => "s",
      ms: () => "ms",
    },
  },
});

export default {
  props: ['results', 'running', 'value', 'executeTime', 'wrapText', 'active', 'elapsedTime', 'editing', 'changesCount', 'changesString', 'resultEditable'],
  components: { Statusbar },
  data() {
    return {
      showHint: false,
      showSwitch: false,
      selectedResult: 0
    }
  },

  watch: {
    value(newValue, oldValue) {
      // fixes bug where result doesn't change because selectedResult doesn't change
      // FIXME: We shouldn't be storing selectedResult state at all,
      // just relying on the value prop and emitting 'input'
      if (this.selectedResult !== newValue)
        this.selectedResult = newValue
    },
    results() {
      if (this.results && this.results.length > 1 && !this.hasUsedDropdown) {
        this.showHint = true
        setTimeout(() => this.showHint = false, 2000)
      }
    },
    selectedResult(newValue, oldValue) {
      this.$emit('input', this.selectedResult);
      if (this.hasUsedDropdown === false) {
        this.hasUsedDropdown = true
      }
    }
  },
  computed: {
    ...mapGetters(['dialect', 'dialectData']),
    ...mapState('settings', ['settings']),
    ...mapState(['usedConfig']),
    userKeymap: {
      get() {
        const value = this.settings?.keymap.value;
        return value && this.keymapTypes.map(k => k.value).includes(value) ? value : 'default';
      },
      set(value) {
        if (value === this.userKeymap || !this.keymapTypes.map(k => k.value).includes(value)) return;
        this.trigger(AppEvent.switchUserKeymap, value)
      }
    },
    keymapTypes() {
      return this.$config.defaults.keymapTypes
    },
    hasUsedDropdown: {
      get() {
        return this.settings?.hideResultsDropdown?.value ?? false
      },
      set(value) {
        this.$store.dispatch('settings/save', { key: 'hideResultsDropdown', value })
      }
    },
    rowCount() {
      return this.result && this.result.rows ? this.result.rows.length : 0
    },
    result() {
      return this.results[this.value]
    },
    affectedRowsText() {
      if (!this.result) {
        return null
      }
      const rows = this.result.affectedRows || 0
      return `${rows}`
    },
    executeTimeText() {
      if (!this.executeTime) {
        return null
      }
      const executeTime = this.executeTime || 0

      return (executeTime < 5000) ? `${executeTime}ms` : shortEnglishHumanizer(executeTime)
    },
    executionTimeTitle() {
      if (!this.executeTime) {
        return null;
      }
      return this.$t('editor.status.executionTime', { time: humanizeDuration(this.executeTime) })
    },
    elapsedTimeText() {
      return formatSeconds(this.elapsedTime);
    },
    rowCountTooltip() {
      const base = this.$t('editor.status.records', { n: this.rowCount })
      if (this.result && this.result.truncated) {
        return `${base}${this.$t('editor.status.truncated')}`
      }
      return base
    },
    downloadFullTooltip() {
      if (this.result?.truncated) {
        return this.$t('editor.status.downloadFullTooltipTruncated', { rows: this.result.totalRowCount })
      }
      return this.$t('editor.status.downloadFullTooltipDefault')
    },
    keymap() {
      return this.$vHotkeyKeymap({
        'queryEditor.selectNextResult': this.changeSelectedResult.bind(this, 1),
        'queryEditor.selectPreviousResult': this.changeSelectedResult.bind(this, -1),
      })
    },
    canEdit() {
      return !this.dialectData?.disabledFeatures?.resultEditing;
    },
    editButtonTooltip() {
      if (this.usedConfig?.readOnlyMode) {
        return this.$t('editor.status.editTooltipReadOnly');
      } else if (this.resultEditable) {
        return this.$t('editor.status.editTooltipOk');
      } else {
        return this.$t('editor.status.editTooltipNoPk');
      }
    }
  },
  methods: {
    changeSelectedResult(direction) {
      const newIndex =  this.selectedResult + direction;
      if (newIndex >= 0 && newIndex < this.results?.length) {
        this.selectedResult = newIndex;
      }
    },
    // Attribution: https://stackoverflow.com/questions/10599933/convert-long-number-into-abbreviated-string-in-javascript-with-a-special-shortn/10601315
    shortNum(num, fixed) {
      // fix "TypeError: Cannot read property 'toPrecision' of undefined" (after INSERT and CREATE TABLE commands)
      if (num === null || typeof num === 'undefined') { return null; } // terminate early

      if (num === 0) { return '0'; } // terminate early
      fixed = (!fixed || fixed < 0) ? 0 : fixed; // number of decimal places to show
      const b = (num).toPrecision(2).split("e"), // get power
        k = b.length === 1 ? 0 : Math.floor(Math.min(b[1].slice(1), 14) / 3), // floor at decimals, ceiling at trillions
        c = k < 1 ? num.toFixed(0 + fixed) : (num / Math.pow(10, k * 3)).toFixed(1 + fixed), // divide by power
        d = c < 0 ? c : Math.abs(c), // enforce -0 is 0
        e = d + ['', 'K', 'M', 'B', 'T'][k]; // append power
      return e;
    },
    stopEditing() {
      this.$emit('stopEditing');
    },
    editResults() {
      this.$emit('editResults');
    },
    saveChanges() {
      this.$emit('saveChanges');
    },
    copyToSql() {
      this.$emit('copyToSql');
    },
    discardChanges() {
      this.$emit('discardChanges');
    },
    download(format) {
      this.$emit('download', format)
    },
    copyToClipboard() {
      this.$emit('clipboard')
    },
    copyToClipboardJson() {
      this.$emit('clipboardJson')
    },
    copyToClipboardMarkdown() {
      this.$emit('clipboardMarkdown')
    },
    submitCurrentQueryToFile() {
      this.$emit('submitCurrentQueryToFile')
    },
  }
}
</script>
