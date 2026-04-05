<script setup lang="ts">

import FilterToggle from "@/components/FilterToggle.vue";
import {priorityColors} from "@/utils/colors.ts";
import {useMiliusStore} from "@/stores/milius.ts";

const store = useMiliusStore();

</script>

<template>
  <div class="filters">
    <FilterToggle v-model="store.filterValues.higher" label="Higher" :color="priorityColors.higher"  />
    <FilterToggle v-model="store.filterValues.normal" label="Normal" :color="priorityColors.normal" />
    <FilterToggle v-model="store.filterValues.lower" label="Lower" :color="priorityColors.lower" />
  </div>
</template>

<style scoped>

</style>