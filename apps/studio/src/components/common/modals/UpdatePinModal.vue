<template>
  <portal to="modals">
    <modal
      :name="modalName"
      @before-open="beforeOpen"
      @opened="opened"
      class="vue-dialog beekeeper-modal update-pin-modal"
    >
      <form v-kbd-trap="true" @submit.prevent="submit">
        <div class="dialog-content">
          <div class="dialog-c-title has-icon">
            <i class="material-icons">edit</i>
            {{ $t('modal.pin.updateYourPin') }}
            <a class="close-btn btn btn-fab" href="#" @click.prevent="close">
              <i class="material-icons">clear</i>
            </a>
          </div>
          <div class="description">
            <p>{{ $t('modal.pin.updateDescription') }}</p>
          </div>

          <error-alert v-if="errorMessage" :error="errorMessage" />
          <error-alert
            v-if="!valid && attemptedSubmit"
            :error="$t('modal.pin.newPinMinLength', { min: $bksConfig.security.minPinLength })"
            :title="$t('modal.pin.fixErrors')"
          />

          <div class="form-group form-group-password">
            <label for="input-old-pin">{{ $t('modal.pin.currentPin') }}</label>
            <input
              id="input-old-pin"
              name="oldPin"
              :type="showOldPin ? 'text' : 'password'"
              v-model="oldPin"
              ref="oldPinInput"
              :placeholder="$t('modal.pin.enterCurrentPin')"
            >
            <i
              class="material-icons password-icon"
              @click="toggleOldPinVisibility"
              :title="showOldPin ? $t('modal.pin.hideCurrentPin') : $t('modal.pin.showCurrentPin')"
            >
              {{ showOldPin ? "visibility_off" : "visibility" }}
            </i>
          </div>

          <div class="form-group form-group-password">
            <label for="input-new-pin">{{ $t('modal.pin.newPin') }}</label>
            <input
              id="input-new-pin"
              name="newPin"
              :type="showNewPin ? 'text' : 'password'"
              v-model="newPin"
              :placeholder="$t('modal.pin.pinPlaceholder', { min: $bksConfig.security.minPinLength })"
            >
            <i
              class="material-icons password-icon"
              @click="toggleNewPinVisibility"
              :title="showNewPin ? $t('modal.pin.hideNewPin') : $t('modal.pin.showNewPin')"
            >
              {{ showNewPin ? "visibility_off" : "visibility" }}
            </i>
          </div>

          <div class="alert alert-info">
            <i class="material-icons">info</i>
            <div class="alert-body">
              {{ $t('modal.pin.newPinEncrypted') }}&nbsp;<external-link href="https://docs.beekeeperstudio.io/user_guide/configuration#forgot-pin">
                {{ $t('modal.pin.forgotCurrentPin') }}
              </external-link>
            </div>
          </div>
        </div>
        <div class="vue-dialog-buttons">
          <button
            class="btn btn-flat btn-cancel"
            type="button"
            @click.prevent="close"
          >
            {{ $t('common.cancel') }}
          </button>
          <button
            class="btn btn-primary"
            type="submit"
            @click.prevent="submit"
            :disabled="submitting || !valid"
          >
            {{ $t('common.submit') }}
          </button>
        </div>
      </form>
    </modal>
  </portal>
</template>

<script lang="ts">
import Vue from "vue";
import { AppEvent } from "@/common/AppEvent";
import ErrorAlert from "@/components/common/ErrorAlert.vue";
import ExternalLink from "@/components/common/ExternalLink.vue";

export default Vue.extend({
  components: { ErrorAlert, ExternalLink },
  data() {
    return {
      modalName: "update-pin-modal",
      submitting: false,
      oldPin: "",
      newPin: "",
      showOldPin: false,
      showNewPin: false,
      errorMessage: "",
      attemptedSubmit: false,
    };
  },
  computed: {
    rootBindings() {
      return [{ event: AppEvent.updatePin, handler: this.open }];
    },
    valid() {
      return this.newPin.length >= this.$bksConfig.security.minPinLength;
    },
  },
  methods: {
    beforeOpen() {
      this.submitting = false;
      this.newPin = "";
      this.oldPin = "";
      this.showOldPin = false;
      this.showNewPin = false;
      this.errorMessage = "";
      this.attemptedSubmit = false;
    },
    opened() {
      this.$nextTick(() => {
        this.$refs.oldPinInput.focus();
      });
    },
    close() {
      this.$modal.hide(this.modalName);
    },
    toggleOldPinVisibility() {
      this.showOldPin = !this.showOldPin;
    },
    toggleNewPinVisibility() {
      this.showNewPin = !this.showNewPin;
    },
    open() {
      this.$modal.show(this.modalName);
    },
    async submit() {
      this.attemptedSubmit = true;

      if (this.submitting) {
        return;
      }

      if (!this.valid) {
        return;
      }

      this.submitting = true;
      this.errorMessage = "";

      try {
        await this.$util.send("lock/update", {
          oldPin: this.oldPin,
          newPin: this.newPin,
        });
        this.close();
      } catch (e) {
        this.errorMessage = e.message;
      }
      this.submitting = false;
    },
  },
  mounted() {
    this.registerHandlers(this.rootBindings);
  },
  beforeDestroy() {
    this.unregisterHandlers(this.rootBindings);
  },
});
</script>
