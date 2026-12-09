<script setup lang="ts">
import { computed } from 'vue';
import { NInput, NSelect } from 'naive-ui';
import SearchIcon from '~icons/ant-design/search-outlined';
import { useI18n } from 'vue-i18n';
import type { RepairControlAssetFilter, RepairMACVerification } from '@/service/api/repair';

const { t } = useI18n();

const macVerificationOptions = computed(() => [
  { label: t('page.repairRecords.macVerificationAll'), value: 'all' },
  { label: t('page.repairRecords.macVerifiedBadge'), value: 'verified' },
  { label: t('page.repairRecords.macVerificationUnverified'), value: 'unverified' }
]);

const controlAssetOptions = computed(() => [
  { label: t('page.repairRecords.macVerificationAll'), value: 'all' },
  { label: t('page.repairRecords.macAssetMatched'), value: 'matched' },
  { label: t('page.repairRecords.controlAssetFilterUnmatched'), value: 'unmatched' },
  { label: t('page.repairRecords.macAssetUnavailable'), value: 'unavailable' }
]);

const translatedRepairTypeOptions = computed(() => [
  { label: t('business.repairType.wholeMachine'), value: "整机" },
  { label: t('business.repairType.hashBoard'), value: "算力板" },
]);

const translatedRepairResultOptions = computed(() => [
  { label: t('business.repairResult.pending'), value: 1 },
  { label: t('business.repairResult.unrepaired'), value: 2 },
  { label: t('business.repairResult.repaired'), value: 3 },
  { label: t('business.repairResult.scrapped'), value: 4 },
]);

const props = defineProps<{
  workOrderNo: string;
  sn: string;
  macAddress: string;
  macVerification: RepairMACVerification;
  controlAssetStatus: RepairControlAssetFilter;
  repairResult?: number;
  siteId?: number;
  repairType?: string;
  siteOptions?: { label: string; value: number }[];
}>();

const emit = defineEmits<{
  (e: 'update:work-order-no', val: string): void;
  (e: 'update:sn', val: string): void;
  (e: 'update:mac-address', val: string): void;
  (e: 'update:mac-verification', val: RepairMACVerification): void;
  (e: 'update:control-asset-status', val: RepairControlAssetFilter): void;
  (e: 'update:repair-result', val?: number): void;
  (e: 'update:site-id', val?: number): void;
  (e: 'update:repair-type', val?: string): void;
}>();
</script>

<template>
  <div class="repair-filters">
    <div class="repair-filters__mac">
      <NInput
        :value="macAddress"
        :placeholder="t('page.repairRecords.searchMacAddress')"
        :input-props="{ 'aria-label': t('page.repairRecords.macAddress') }"
        clearable
        size="small"
        class="repair-filters__mac-input"
        @update:value="emit('update:mac-address', $event)"
      >
        <template #prefix><SearchIcon /></template>
      </NInput>
      <span class="repair-filters__verification-label">{{ t('page.repairRecords.macVerification') }}</span>
      <NSelect
        :value="macVerification"
        :options="macVerificationOptions"
        :aria-label="t('page.repairRecords.macVerification')"
        class="repair-filters__verification"
        size="small"
        @update:value="emit('update:mac-verification', $event)"
      />
    </div>

    <div class="repair-filters__control">
      <span class="repair-filters__verification-label">{{ t('page.repairRecords.controlAssetFilter') }}</span>
      <NSelect
        :value="controlAssetStatus"
        :options="controlAssetOptions"
        :aria-label="t('page.repairRecords.controlAssetFilter')"
        class="repair-filters__control-select"
        size="small"
        @update:value="emit('update:control-asset-status', $event)"
      />
    </div>

    <div class="repair-filters__details">
      <NSelect
        v-if="siteOptions"
        :value="siteId"
        :options="siteOptions"
        class="repair-filters__site"
        :placeholder="t('page.repairRecords.site')"
        clearable
        filterable
        size="small"
        @update:value="emit('update:site-id', $event ?? undefined)"
      />
      <NInput
        :value="sn"
        :placeholder="t('page.repairRecords.snCode')"
        :input-props="{ 'aria-label': t('page.repairRecords.snCode') }"
        clearable
        size="small"
        @update:value="emit('update:sn', $event)"
      />
      <NInput
        :value="workOrderNo"
        :placeholder="t('page.repairRecords.orderNo')"
        :input-props="{ 'aria-label': t('page.repairRecords.orderNo') }"
        clearable
        size="small"
        @update:value="emit('update:work-order-no', $event)"
      />
      <NSelect
        :value="repairType"
        :options="translatedRepairTypeOptions"
        :placeholder="t('page.repairRecords.repairType')"
        clearable
        size="small"
        @update:value="emit('update:repair-type', $event ?? undefined)"
      />
      <NSelect
        :value="repairResult"
        :options="translatedRepairResultOptions"
        :placeholder="t('page.repairRecords.repairResult')"
        clearable
        size="small"
        @update:value="emit('update:repair-result', $event ?? undefined)"
      />
    </div>
  </div>
</template>

<style scoped>
.repair-filters {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px 12px;
  padding: 10px 12px;
  border: 1px solid var(--repair-line);
  border-radius: 10px;
  background: var(--repair-surface);
}

.repair-filters__mac {
  display: flex;
  flex: 0 1 356px;
  align-items: center;
  gap: 6px;
  min-width: 0;
  padding: 4px;
  border: 1px solid var(--repair-verified-line);
  border-radius: 8px;
  background: var(--repair-verified-tint);
}

.repair-filters__mac-input {
  flex: 1;
  min-width: 0;
}

.repair-filters__verification-label {
  flex: none;
  color: var(--repair-ink);
  font-size: 12px;
  font-weight: 600;
  white-space: nowrap;
}

.repair-filters__verification {
  flex: 0 0 110px;
}

.repair-filters__control {
  display: flex;
  align-items: center;
  gap: 6px;
}

.repair-filters__control-select {
  width: 128px;
}

.repair-filters__details {
  display: grid;
  flex: 1 1 570px;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  gap: 8px;
  min-width: 0;
}

@media (max-width: 700px) {
  .repair-filters__mac {
    flex-basis: 100%;
  }

  .repair-filters__details {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .repair-filters__site {
    grid-column: 1 / -1;
  }
}
</style>
