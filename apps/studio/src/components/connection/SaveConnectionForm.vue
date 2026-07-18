<template>
  <div class="save-connection expand">
    <h3 class="dialog-c-title">
      {{ $t('connection.save.title') }}
    </h3>
    <div class="form-group">
      <input
        class="form-control"
        ref="nameInput"
        @keydown.enter.prevent.stop="save"
        type="text"
        v-model="config.name"
        :placeholder="$t('connection.save.namePlaceholder')"
        :disabled="disabled"
      >
    </div>

    <div class="form-group" v-if="folders && folders.length > 0">
      <label>{{ $t('connection.save.folder') }} <i v-if="!isUltimate && !isCloud && !$hidePaidPrompts" class="material-icons menu-icon">stars</i></label>
      <select v-model="config.connectionFolderId" :disabled="disabled || (!isUltimate && !isCloud)">
        <option :value="null">
          {{ $t('connection.save.noFolder') }}
        </option>
        <option v-for="f in folders" :key="f.id" :value="f.id">
          {{ f.name }}
        </option>
      </select>
    </div>

    <div class="row flex-middle">
      <label
        class="checkbox-group"
        for="rememberPassword"
      >
        <input
          class="form-control"
          id="rememberPassword"
          type="checkbox"
          name="rememberPassword"
          v-model="config.rememberPassword"
          :disabled="disabled"
        >
        <span>{{ $t('connection.save.rememberPassword') }}</span>
        <i
          class="material-icons"
          v-tooltip="$t('connection.save.passwordTooltip')"
        >help_outlined</i>
      </label>
      <span class="expand" />
      <ColorPicker
        :value="config.labelColor"
        v-model="config.labelColor"
        :disabled="disabled"
      />
    </div>

    <div class="save-actions">
      <button
        v-if="canCancel"
        class="btn btn-flat"
        @click.prevent="$emit('cancel')"
        :disabled="disabled"
      >
        {{ $t('connection.action.cancel') }}
      </button>
      <button
        class="btn btn-primary save"
        @click.prevent="save"
        :disabled="disabled"
      >
        {{ $t('connection.action.save') }}
      </button>
    </div>
  </div>
</template>
<script>
import ColorPicker from '../common/form/ColorPicker.vue';
export default {
  components: { ColorPicker },
  props: ['config', 'canCancel', 'selectInput', 'folders', 'isUltimate', 'isCloud', 'disabled'],
  mounted(){
    if(this.selectInput) {
      const $input = this.$refs.nameInput
      $input.focus()
      const len = $input.value.length
      $input.setSelectionRange(len, len)
    }
  },
  methods: {
    save() {
      this.$emit('save', this.config)
    }
  }
}
</script>
