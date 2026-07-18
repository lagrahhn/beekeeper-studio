<template>
  <div class="progress-bar">
    <div class="flex-col layout-center">
      <span>{{ message || 'loading...' }}</span>
      <a
        v-if="canCancel"
        @click.prevent="$emit('cancel')"
        :title="$t('editor.progress.cancelTooltip')"
        class="cancel-query btn btn-flat"
      >{{ $t('editor.progress.cancel') }}</a>
    </div>
  </div>
</template>
<script type="text/javascript">
  export default {
    props: {
      message: {
        type: String,
        required: false,
        default: null
      },
      canCancel: {
        type: Boolean,
        required: false,
        default: true
      }
    }
  }
</script>
