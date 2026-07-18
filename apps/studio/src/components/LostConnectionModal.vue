<template>
  <portal to="modals">
    <modal
      class="vue-dialog beekeeper-modal"
      :name="modalName"
      @before-close="beforeClose"
    >
      <div class="dialog-content">
        <slot name="title">
          <div
            class="dialog-c-title"
          >
            {{ $t('modal.lostConnection.title') }}
          </div>
        </slot>
        <slot name="message">
          <div>
            {{ connError }} {{ $t('modal.lostConnection.message') }}
          </div>
        </slot>
      </div>
      <div class="vue-dialog-buttons">
        <button
          class="btn btn-flat"
          type="button"
          @click.prevent="disconnect"
          autofocus
          ref="dcButton"
        >
          {{ $t('modal.lostConnection.disconnect') }}
        </button>
        <button
          class="btn btn-primary"
          type="button"
          @click.prevent="connect"
        >
          {{ $t('modal.lostConnection.reconnect') }}
        </button>
      </div>
    </modal>
  </portal>
</template>

<script lang="ts">
import Vue from 'vue'
import { mapState } from 'vuex'

export default Vue.extend({
  data() {
    return {
      modalName: 'lost-connection-modal'
    }
  },
  computed: {
    ...mapState(['connError'])
  },
  watch: {
    connError(value) {
      if (value && value != "") {
        this.$modal.show(this.modalName);
      }
    }
  },
  methods: {
    beforeClose() {
      this.$store.commit('setConnError', null);
    },
    async connect() {
      try {
        const reconnected = await this.$store.dispatch('reconnect');
        if (!reconnected) return;
        this.$modal.hide(this.modalName);
      } catch (e) {
        this.$noty.error(e.message ?? e);
      }
    },
    disconnect() {
      this.$store.dispatch('disconnect');
      this.$modal.hide(this.modalName);
    }
  }
})
</script>
