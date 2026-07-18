<template>
  <modal name="license" class="vue-dialog beekeeper-modal" @opened="init">
    <form @submit.prevent="submitLicense">
      <div class="dialog-content">
        <div class="dialog-c-title">
          {{ $t('license.manageTitle') }}
        </div>
        <!-- CLOSE BUTTON -->
        <a class="close-btn btn btn-fab" href="#" @click.prevent="$modal.hide('license')">
          <i class="material-icons">clear</i>
        </a>
        <div class="existing-licenses" v-if="license">
          <p>{{ $t('license.currentInfo') }}</p>
          <div class="dialog-c-subtitle">
            <license-information :license="license" :license-status="licenseStatus" />
          </div>
        </div>
        <div v-else>
          <div class="alert alert-info">
            <i class="material-icons-outlined">info</i>
            <span>{{ $t('license.enterInfo') }} <a
                href="https://docs.beekeeperstudio.io/support/upgrading-from-the-community-edition/"
              >{{ $t('common.learnMore') }}</a>.</span>
          </div>
          <p>{{ $t('license.noLicenses') }}</p>
          <p class="text-muted small" v-if="trialLicense">
            {{ $t('license.trialExpiry', { timeAgo: timeAgo(trialLicense.validUntil), date: trialLicense.validUntil.toLocaleDateString() }) }}
          </p>
          <error-alert :error=" error" />
          <div class="form-group">
            <label for="email">{{ $t('license.nameLabel') }}</label>
            <input type="text" v-model="email">
          </div>
          <div class="form-group">
            <label for="key">{{ $t('license.keyLabel') }}</label>
            <input type="text" v-model="key">
          </div>
        </div>
      </div>
      <div class="vue-dialog-buttons flex flex-middle">
        <span class="app-version small text-muted">{{ $t('license.currentAppVersion', { version: $config.appVersion }) }}</span>
        <span class="expand" />
        <span>
          <a href="https://beekeeperstudio.io/pricing" class="btn btn-flat">{{ $t('license.buy') }}</a>
          <button v-if="!realLicenses?.length" type="submit" class="btn btn-primary mt-2">{{ $t('license.submit') }}</button>
        </span>
      </div>
    </form>
  </modal>
</template>
<script lang="ts">
import { AppEvent } from '@/common/AppEvent'
import Vue from 'vue'
import { mapGetters, mapState } from 'vuex'
import ErrorAlert from '../common/ErrorAlert.vue'
import LicenseInformation from './LicenseInformation.vue'
import _ from 'lodash'
export default Vue.extend({
  components: { ErrorAlert, LicenseInformation },
  data: () => ({
    email: null, key: null,
    error: null
  }),
  mounted() {
    this.registerHandlers(this.rootBindings)
  },
  computed: {
    ...mapState('licenses', {'licenseStatus': 'status'}),
    ...mapGetters('licenses', { 'realLicenses': 'realLicenses', 'trialLicense': 'trialLicense'}),
    license() {
      // there should only ever be 1 license
      return this.realLicenses?.[0]
    },
    rootBindings() {
      return [
        {
          event: AppEvent.enterLicense,
          handler: this.openModal
        }
      ]
    },
  },
  methods: {

    isSubscription(license) {
      return license.supportUntil > new Date('2888-01-1')
    },
    timeAgo(date) {
      return this.$bks.timeAgo(date)
    },
    openModal() {
      console.log("opening license modal")
      this.$modal.show('license')
    },
    init() {
      this.email = null
      this.key = null
      this.error = null
    },
    async submitLicense() {
      try {
        await this.$store.dispatch('licenses/add', { email: this.email, key: this.key })
        this.$noty.success(this.$t('license.registeredSuccess'))
        this.$modal.hide('license')
        this.$store.dispatch('licenseEntered')
      } catch (error) {
        this.error = error
      }
    }
  }
})
</script>

