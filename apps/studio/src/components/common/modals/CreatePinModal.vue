<template>
  <portal to="modals">
    <modal
      :name="modalName"
      :click-to-close="false"
      @opened="opened"
      class="vue-dialog beekeeper-modal create-pin-modal"
    >
      <form v-kbd-trap="true" @submit.prevent="submit">
        <div class="dialog-content">
          <div class="dialog-c-title has-icon">
            <i class="material-icons">lock</i>
            {{ $t('modal.pin.createYourPin') }}
          </div>
          <div class="description">
            <p>{{ $t('modal.pin.createDescription') }}</p>
          </div>

          <error-alert v-if="errorMessage" :error="errorMessage" />
          <error-alert
            v-else-if="!validation.isValid && attemptedSubmit"
            :error="validation.message"
            :title="$t('modal.pin.fixErrors')"
          />

          <div class="form-group form-group-password">
            <label for="input-pin">{{ $t('modal.pin.pinLabel') }}</label>
            <input
              id="input-pin"
              name="pin"
              :type="showPin ? 'text' : 'password'"
              v-model="pin"
              ref="pinInput"
              :placeholder="$t('modal.pin.pinPlaceholder', { min: $bksConfig.security.minPinLength })"
            >
            <i
              class="material-icons password-icon"
              @click="togglePinVisibility"
              :title="showPin ? $t('modal.pin.hidePin') : $t('modal.pin.showPin')"
            >
              {{ showPin ? "visibility_off" : "visibility" }}
            </i>
          </div>

          <div class="form-group form-group-password">
            <label for="input-confirm-pin">{{ $t('modal.pin.confirmPin') }}</label>
            <input
              id="input-confirm-pin"
              name="confirmPin"
              :type="showConfirmPin ? 'text' : 'password'"
              v-model="confirmPin"
              :placeholder="$t('modal.pin.confirmPlaceholder')"
            >
            <i
              class="material-icons password-icon"
              @click="toggleConfirmPinVisibility"
              :title="showConfirmPin ? $t('modal.pin.hidePin') : $t('modal.pin.showPin')"
            >
              {{ showConfirmPin ? "visibility_off" : "visibility" }}
            </i>
          </div>

          <div class="alert alert-info">
            <i class="material-icons">info</i>
            <div class="alert-body">
              {{ $t('modal.pin.pinEncrypted') }}
            </div>
          </div>

          <div class="alert alert-warning">
            <i class="material-icons">warning</i>
            <div class="alert-body">
              <span>
                {{ $t('modal.pin.pinRecoveryWarning') }}
                <external-link href="https://docs.beekeeperstudio.io/user_guide/configuration#forgot-pin">
                  {{ $t('modal.pin.pinRecovery') }}
                </external-link>
              </span>
            </div>
          </div>
        </div>
        <div class="vue-dialog-buttons">
          <button
            class="btn btn-primary"
            type="submit"
            @click.prevent="submit"
            :disabled="submitting || !validation.isValid"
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
import ErrorAlert from "@/components/common/ErrorAlert.vue";
import ExternalLink from "@/components/common/ExternalLink.vue";

export default Vue.extend({
  components: { ErrorAlert, ExternalLink },
  data() {
    return {
      modalName: "create-pin-modal",
      submitting: false,
      pin: "",
      confirmPin: "",
      showPin: false,
      showConfirmPin: false,
      errorMessage: "",
      attemptedSubmit: false,
    };
  },
  computed: {
    validation() {
      if (this.pin.length < this.$bksConfig.security.minPinLength) {
        return {
          isValid: false,
          message: this.$t('modal.pin.pinMinLength', { min: this.$bksConfig.security.minPinLength })
        };
      }
      if (this.pin !== this.confirmPin) {
        return {
          isValid: false,
          message: this.$t('modal.pin.pinMismatch')
        };
      }
      return {
        isValid: true,
        message: ""
      };
    },
  },
  methods: {
    close() {
      this.$modal.hide(this.modalName);
    },
    opened() {
      this.$nextTick(() => {
        this.$refs.pinInput.focus();
      });
    },
    togglePinVisibility() {
      this.showPin = !this.showPin;
    },
    toggleConfirmPinVisibility() {
      this.showConfirmPin = !this.showConfirmPin;
    },
    async submit() {
      this.attemptedSubmit = true;

      if (this.submitting) {
        return;
      }

      if (!this.validation.isValid) {
        return;
      }

      this.submitting = true;
      this.errorMessage = "";

      try {
        await this.$util.send("lock/create", { pin: this.pin });
        this.close();
      } catch (e) {
        this.errorMessage = e.message;
        this.submitting = false;
      }
    },
  },
});
</script>
