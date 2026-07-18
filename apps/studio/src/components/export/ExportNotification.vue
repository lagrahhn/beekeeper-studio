<template>
  <div />
</template>
<script>
import Noty from "noty";
import ExportInfo from "./mixins/export-info";
import { ExportStatus } from '../../lib/export/models'

export default {
  mixins: [ExportInfo],
  props: ['exporter', 'exportId'],
  data() {
    return {
      percentComplete: 0,
      countExported: 0,
      exportName: null,
      notification: null,
    }
  },
  computed: {
    notificationText() {
      const countExported = this.countExported;
      const percentComplete = this.percentComplete;
      return percentComplete && percentComplete >= 0
        ? this.$t('export.exportingTable', { percent: percentComplete, name: this.exportName })
        : this.$t('export.exportingQuery', { count: countExported ?? '0', name: this.exportName })
    },
  },
  methods: {
    async cancelExport() {
      if (!this.exportId) {
        return;
      }
      await this.$util.send('export/cancel', { id: this.exportId });
      this.notification.close();
      const exportName = await this.$util.send('export/name', { id: this.exportId });
      this.$noty.error(this.$t('export.aborted', { name: exportName }));
    },
    async updateExportName() {
      this.exportName = await this.$util.send('export/name', { id: this.exportId });
    },
    async updateProgress(progress) {
      // not quite sure why this hackiness (and only this hackiness) finally made it work but i'll take it
      this.countExported = progress.countExported
      this.percentComplete = progress.percentComplete ? progress.percentComplete : progress.countExported
    }
  },
  watch: {
    percentComplete() {
      if(this.percentComplete === 100) {
        setTimeout(()=> this.notification.close(), 2000);
      }
    },
    notificationText: {
      handler() {
        if (this.notification) {
          this.notification?.setText(this.notificationText);
        }
      },
    },
  },
  async mounted() {
    const status = await this.$util.send('export/status', { id: this.exportId });
    this.exportName = await this.$util.send('export/name', { id: this.exportId });
    this.notification = new Noty({
      text: this.notificationText,
      layout: "bottomRight",
      timeout: false,
      closeWith: 'button',
      buttons: [
        Noty.button(this.$t('common.cancel'), "btn btn-flat", this.cancelExport.bind(this)),
        Noty.button(this.$t('common.hide'), "btn btn-primary", () => this.notification.close()),
      ],
      queue: "export",
    });
    if (status === ExportStatus.Exporting) {
      this.$util.addListener(`onExportProgress/${this.exportId}`, this.updateProgress.bind(this));
      this.notification.show();
    }
  },
  beforeDestroy() {
    this.$util.removeListener(`onExportProgress/${this.exportId}`);
    this.notification?.close();
  },
};
</script>
