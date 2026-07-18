<template>
  <div class="upgrade-panel" :class="{ 'upgrade-panel--standalone': standalone }">
    <div class="upgrade-panel-scroll">
      <!-- Header -->
      <div class="upgrade-panel-header">
        <img class="bk-badge" :src="logoUrl" alt="Beekeeper Studio">
        <div class="title-block" :class="{ triggered }">
          <div v-if="triggered" class="eyebrow">
            <i class="material-icons">lock</i>
            <span>{{ $t('upgrade.required') }}</span>
          </div>
          <h2 class="title">
            {{ triggered ? $t('upgrade.unlock', { feature: featureName }) : $t('upgrade.upgradeApp') }}
          </h2>
        </div>
      </div>
      <p v-if="triggered" class="subtitle">
        {{ $t('upgrade.plusMoreFeatures') }}
      </p>

      <!-- What you unlock -->
      <div class="unlock-section">
        <div class="section-label">
          {{ $t('upgrade.whatYouUnlock') }}
        </div>
        <ul class="unlock-list">
          <li
            v-for="item in unlockList"
            :key="item.id"
            class="unlock-item"
          >
            <i
              class="material-icons unlock-icon"
              :style="{ color: item.color }"
            >{{ item.icon }}</i>
            <div class="unlock-text">
              <span class="unlock-title">{{ item.title }}</span>
              <span v-if="item.blurb" class="unlock-blurb">{{ item.blurb }}</span>
            </div>
          </li>
          <li class="unlock-more">
            <a
              href="#"
              @click.prevent="learnMore"
            >
              {{ $t('upgrade.andMuchMore') }}
              <span class="link-emphasis">{{ $t('upgrade.seeFullList') }}</span>
              <i class="material-icons">arrow_forward</i>
            </a>
          </li>
        </ul>
      </div>

      <!-- Testimonial -->
      <figure class="testimonial">
        <div class="avatar">
          MK
        </div>
        <div class="testimonial-body">
          <blockquote>
            “By far the most user-friendly DB GUI out there. Our whole team bought a license.”
          </blockquote>
          <figcaption>
            <span class="author">Matt K</span>
            <span class="sep">·</span>
            <span class="role">Engineering Lead, MinnHealth</span>
          </figcaption>
        </div>
      </figure>

      <!-- CTAs -->
      <div class="cta-row">
        <UpsellButtons @started-trial="$emit('started-trial')" />
      </div>
    </div>

    <!-- Lifetime license footer band -->
    <div class="lifetime-footer" v-tooltip="$t('upgrade.lifetimeTooltip')">
      <i class="material-icons">all_inclusive</i>
      <span>
        <strong>{{ $t('upgrade.lifetimeLicense') }}</strong>
        - {{ $t('upgrade.lifetimeIncluded') }}<span class="asterisk">*</span>
      </span>
    </div>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import UpsellButtons from './common/UpsellButtons.vue'
import logoUrl from '@/assets/logo.svg'

const UPGRADE_URL = 'https://www.beekeeperstudio.io/upgrade'

const FEATURES = [
  {
    id: 'ai',
    titleKey: 'upgrade.features.ai.title',
    blurbKey: 'upgrade.features.ai.blurb',
    icon: 'auto_awesome',
    color: 'var(--bks-brand-pink, #ff78f7)'
  },
  {
    id: 'json',
    titleKey: 'upgrade.features.json.title',
    blurbKey: 'upgrade.features.json.blurb',
    icon: 'data_object',
    color: 'var(--bks-item-view, #4ad0ff)'
  },
  {
    id: 'organize',
    titleKey: 'upgrade.features.organize.title',
    blurbKey: 'upgrade.features.organize.blurb',
    icon: 'folder',
    color: 'var(--bks-text, rgba(255,255,255,0.67))'
  },
  {
    id: 'workspaces',
    titleKey: 'upgrade.features.workspaces.title',
    blurbKey: 'upgrade.features.workspaces.blurb',
    icon: 'cloud',
    color: 'var(--bks-brand-secondary, #4ad0ff)'
  }
] as const

export default Vue.extend({
  components: { UpsellButtons },
  props: {
    featureName: {
      type: String,
      default: null
    },
    // When true, panel adds its own card chrome (border, radius) for inline placement.
    // When false, it's bare so the wrapping modal can supply its own chrome.
    standalone: {
      type: Boolean,
      default: false
    }
  },
  data() {
    return { logoUrl }
  },
  computed: {
    triggered(): boolean {
      return !!this.featureName
    },
    unlockList(): Array<{ id: string, title: string, blurb: string, icon: string, color: string }> {
      const match = this.featureName
        ? FEATURES.find((f) => this.$t(f.titleKey).toLowerCase() === this.featureName!.toLowerCase()
          || f.id === this.featureName!.toLowerCase())
        : null

      const toItem = (f: typeof FEATURES[number]) => ({
        id: f.id,
        title: this.$t(f.titleKey),
        blurb: this.$t(f.blurbKey),
        icon: f.icon,
        color: f.color,
      })

      if (match) {
        return [toItem(match), ...FEATURES.filter((f) => f.id !== match.id).map(toItem)]
      }

      if (this.featureName) {
        const synthetic = {
          id: 'synthetic',
          title: this.featureName,
          blurb: '',
          icon: 'workspace_premium',
          color: 'var(--bks-theme-primary, #fad83b)'
        }
        return [synthetic, ...FEATURES.map(toItem)]
      }

      return FEATURES.map(toItem)
    }
  },
  methods: {
    learnMore() {
      this.$native.openLink(UPGRADE_URL)
    }
  }
})
</script>
