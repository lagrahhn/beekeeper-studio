<template>
  <toggle-form-area
    :title="$t('connection.ssh.tunnel')"
    :expanded="config.sshEnabled"
  >
    <template #header>
      <x-switch
        @click.prevent="config.sshEnabled = !config.sshEnabled"
        :toggled="config.sshEnabled"
        :disabled="disabled"
      />
    </template>
    <template>
      <div class="row alert-row">
        <div class="alert alert-info">
          <i class="material-icons-outlined">info</i>
          <div>{{ $t('connection.ssh.allowTcpForwarding') }}</div>
        </div>
      </div>

      <!-- Bastion -->

      <toggle-form-area
        :title="$t('connection.ssh.bastionOptional')"
        class="bastion-host"
      >
        <div class="row gutter">
          <div class="col s9 form-group">
            <label for="bastionHost">
              {{ $t('connection.ssh.bastionHost') }}
              <i
                class="material-icons help-icon"
                v-tooltip="{ content: hostTooltip, html: true }"
              >help_outlined</i>
            </label>
            <masked-input
              :value="config.sshBastionHost"
              @input="val => config.sshBastionHost = val"
              :disabled="disabled"
            />
          </div>
          <div class="col s3 form-group">
            <label for="sshBastionHostPort">{{ $t('connection.field.port') }} <span class="hint">{{ $t('connection.hint.optional') }}</span></label>
            <masked-input
              :value="config.sshBastionHostPort"
              @input="val => config.sshBastionHostPort = val"
              placeholder="22"
              :disabled="disabled"
            />
          </div>
        </div>

        <div class="form-group">
          <label>{{ $t('connection.ssh.bastionAuth') }}</label>
          <select
            class="form-control"
            v-model="config.sshBastionMode"
            :disabled="disabled"
          >
            <option
              v-for="option in sshModeOptions"
              :key="option.mode"
              :value="option.mode"
            >
              {{ option.label }}
            </option>
          </select>
          <div class="hint">
            <auto-mode-status
              v-if="config.sshBastionMode === 'agent'"
              :ssh-auth-sock="$config.sshAuthSock"
              :is-windows="$config.isWindows"
              :ssh-config-exists="$config.sshConfigExists"
              :ssh-config-path="sshConfigPath"
              :default-ssh-identity-file="$config.defaultSshIdentityFile"
              :home-directory="homeDirectory"
            />
          </div>
        </div>

        <div
          v-if="config.sshBastionMode === 'agent'"
          class="agent flex-col"
        >
          <div class="form-group">
            <label>
              {{ $t('connection.ssh.bastionUsername') }} <span class="hint">{{ $t('connection.hint.optional') }}</span>
              <i
                class="material-icons help-icon"
                v-tooltip="{ content: usernameTooltip, html: true }"
              >help_outlined</i>
            </label>
            <masked-input
              :value="config.sshBastionUsername"
              @input="val => config.sshBastionUsername = val"
              :disabled="disabled"
            />
          </div>
          <platform-warning location="ssh-agent" />
        </div>

        <div
          v-if="config.sshBastionMode === 'keyfile'"
          class="private-key gutter"
        >
          <div class="row">
            <div class="col">
              <div class="form-group">
                <label>
                  {{ $t('connection.ssh.bastionUsername') }} <span class="hint">{{ $t('connection.hint.optional') }}</span>
                  <i
                    class="material-icons help-icon"
                    v-tooltip="{ content: usernameTooltip, html: true }"
                  >help_outlined</i>
                </label>
                <masked-input
                  :value="config.sshBastionUsername"
                  @input="val => config.sshBastionUsername = val"
                  :disabled="disabled"
                />
              </div>
            </div>
          </div>
          <div class="row gutter">
            <div class="col s6 form-group">
              <label>{{ $t('connection.ssh.privateKeyFile') }}</label>
              <file-picker
                v-model="config.sshBastionKeyfile"
                :show-hidden-files="true"
                :default-path="filePickerDefaultPath"
                :disabled="disabled"
              />
            </div>
            <div class="col s6 form-group">
              <label>{{ $t('connection.ssh.keyPassphrase') }} <span class="hint">{{ $t('connection.hint.optional') }}</span></label>
              <input
                type="password"
                class="form-control"
                v-model="config.sshBastionKeyfilePassword"
                :disabled="disabled"
              >
            </div>
          </div>
        </div>

        <div
          v-if="config.sshBastionMode === 'userpass'"
          class="row gutter"
        >
          <div class="col s6">
            <div class="form-group">
              <label>
                {{ $t('connection.ssh.bastionUsername') }} <span class="hint">{{ $t('connection.hint.optional') }}</span>
                <i
                  class="material-icons help-icon"
                  v-tooltip="{ content: usernameTooltip, html: true }"
                >help_outlined</i>
              </label>
              <masked-input
                :value="config.sshBastionUsername"
                @input="val => config.sshBastionUsername = val"
                :disabled="disabled"
              />
            </div>
          </div>
          <div class="col s6">
            <div class="form-group">
              <label>{{ $t('connection.ssh.bastionPassword') }}</label>
              <input
                class="form-control"
                type="password"
                v-model="config.sshBastionPassword"
                :disabled="disabled"
              >
            </div>
          </div>
        </div>
      </toggle-form-area>

      <!-- Target Host -->

      <div class="row gutter">
        <div class="col s9 form-group">
          <label for="sshHost">
            {{ $t('connection.ssh.hostname') }}
            <i
              class="material-icons help-icon"
              v-tooltip="{ content: hostTooltip, html: true }"
            >help_outlined</i>
          </label>
          <masked-input
            :value="config.sshHost"
            @input="val => config.sshHost = val"
            :disabled="disabled"
          />
        </div>
        <div class="col s3 form-group">
          <label for="sshPort">{{ $t('connection.field.port') }} <span class="hint">{{ $t('connection.hint.optional') }}</span></label>
          <masked-input
            :value="config.sshPort"
            @input="val => config.sshPort = val"
            placeholder="22"
            :disabled="disabled"
          />
        </div>
      </div>
      <div class="form-group">
        <label>{{ $t('connection.ssh.authentication') }}</label>
        <select
          class="form-control"
          v-model="config.sshMode"
          :disabled="disabled"
        >
          <option
            v-for="option in sshModeOptions"
            :key="option.mode"
            :value="option.mode"
          >
            {{ option.label }}
          </option>
        </select>
        <div class="hint" v-if="config.sshMode === 'agent'">
          <auto-mode-status
            :ssh-auth-sock="$config.sshAuthSock"
            :is-windows="$config.isWindows"
            :ssh-config-exists="$config.sshConfigExists"
            :ssh-config-path="sshConfigPath"
            :default-ssh-identity-file="$config.defaultSshIdentityFile"
            :home-directory="homeDirectory"
          />
        </div>
      </div>

      <div
        v-if="config.sshMode === 'agent'"
        class="agent flex-col"
      >
        <div class="form-group">
          <label for="sshUsername">
            {{ $t('connection.ssh.username') }} <span class="hint">{{ $t('connection.hint.optional') }}</span>
            <i
              class="material-icons help-icon"
              v-tooltip="{ content: usernameTooltip, html: true }"
            >help_outlined</i>
          </label>
          <masked-input
            :value="config.sshUsername"
            @input="val => config.sshUsername = val"
            :disabled="disabled"
          />
        </div>
        <platform-warning location="ssh-agent" />
      </div>

      <div
        v-if="config.sshMode === 'keyfile'"
        class="private-key gutter"
      >
        <div class="row">
          <div class="col">
            <div class="form-group">
              <label for="sshUsername">
                {{ $t('connection.ssh.username') }} <span class="hint">{{ $t('connection.hint.optional') }}</span>
                <i
                  class="material-icons help-icon"
                  v-tooltip="{ content: usernameTooltip, html: true }"
                >help_outlined</i>
              </label>
              <masked-input
                :value="config.sshUsername"
                @input="val => config.sshUsername = val"
                :disabled="disabled"
              />
            </div>
          </div>
        </div>
        <platform-warning location="ssh-keyfile" />
        <div class="row gutter">
          <div class="col s6 form-group">
            <label for="sshKeyfile">{{ $t('connection.ssh.privateKeyFile') }}</label>
            <file-picker
              v-model="config.sshKeyfile"
              :show-hidden-files="true"
              :default-path="filePickerDefaultPath"
              :disabled="disabled"
            />
          </div>
          <div class="col s6 form-group">
            <label for="sshKeyfilePassword">{{ $t('connection.ssh.keyPassphrase') }} <span class="hint">{{ $t('connection.hint.optional') }}</span></label>
            <input
              type="password"
              class="form-control"
              v-model="config.sshKeyfilePassword"
              :disabled="disabled"
            >
          </div>
        </div>
      </div>
      <div
        v-if="config.sshMode === 'userpass'"
        class="row gutter"
      >
        <div class="col s6">
          <div class="form-group">
            <label for="sshUsername">
              {{ $t('connection.ssh.username') }} <span class="hint">{{ $t('connection.hint.optional') }}</span>
              <i
                class="material-icons help-icon"
                v-tooltip="{ content: usernameTooltip, html: true }"
              >help_outlined</i>
            </label>
            <masked-input
              :value="config.sshUsername"
              @input="val => config.sshUsername = val"
              :disabled="disabled"
            />
          </div>
        </div>
        <div class="col s6">
          <div class="form-group">
            <label for="sshPassword">{{ $t('connection.ssh.password') }}</label>
            <input
              class="form-control"
              type="password"
              v-model="config.sshPassword"
              :disabled="disabled"
            >
          </div>
        </div>
      </div>

      <div class="row gutter">
        <div class="col form-group">
          <label for="sshKeepaliveInterval">
            {{ $t('connection.ssh.keepaliveInterval') }} <i
              class="material-icons"
              style="padding-left: 0.25rem"
              v-tooltip="{ content: $t('connection.ssh.keepaliveTooltip'), html: true}"
            >help_outlined</i>
          </label>
          <input
            type="number"
            v-model.number="config.sshKeepaliveInterval"
            name="sshKeepaliveInterval"
            :placeholder="$t('connection.ssh.keepalivePlaceholder')"
            :disabled="disabled"
          >
        </div>
      </div>
    </template>
  </toggle-form-area>
</template>
<script>
import FilePicker from '@/components/common/form/FilePicker.vue'
import ExternalLink from '@/components/common/ExternalLink.vue'
import ToggleFormArea from '../common/ToggleFormArea.vue'
import MaskedInput from '@/components/MaskedInput.vue'
import PlatformWarning from './PlatformWarning.vue'
import AutoModeStatus from './AutoModeStatus.vue'

export default {
  props: {
    config: Object,
    disabled: {
      type: Boolean,
      default: false
    }
  },
  components: {
    FilePicker, ExternalLink,
    ToggleFormArea, MaskedInput,
    PlatformWarning, AutoModeStatus
  },
  data() {
    return {
      filePickerDefaultPath: window.main.join(platformInfo.homeDirectory, '.ssh'),
      sshConfigPath: window.main.join(platformInfo.homeDirectory, '.ssh', 'config'),
      homeDirectory: platformInfo.homeDirectory,
    }
  },
  computed: {
    sshModeOptions() {
      return [
        { label: this.$t('connection.ssh.mode.automatic'), mode: "agent" },
        { label: this.$t('connection.ssh.mode.keyFile'), mode: 'keyfile' },
        { label: this.$t('connection.ssh.mode.userPass'), mode: "userpass" },
      ]
    },
    hostTooltip() {
      return this.$t('connection.ssh.tooltip.host')
    },
    usernameTooltip() {
      return this.$t('connection.ssh.tooltip.username')
    },
  },
  methods: {
    setMode(option) {
      this.config.sshMode = option.mode
    }
  }
}
</script>

<style scoped>
.help-icon {
  font-size: 14px;
  padding-left: 0.25rem;
  opacity: 0.6;
  vertical-align: middle;
}

body.theme-dark .bastion-host {
  background-color: rgb(from var(--theme-base) r g b / 3.5%);
}

@media (prefers-color-scheme: dark) {
  body.theme-system .bastion-host {
    background-color: rgb(from var(--theme-base) r g b / 3.5%);
  }
}
</style>
