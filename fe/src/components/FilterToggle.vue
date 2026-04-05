<script setup lang="ts">

import {useId} from "vue";

defineProps({
  color: String,
  label: String
})

const id = useId()

const model = defineModel()

</script>

<template>
<div class="filterToggle">
  <input v-model="model" type="checkbox" :id="id" :style="{'accent-color': color }">
  <label :for="id">{{ label }}</label>
</div>
</template>

<style scoped>
.filterToggle {
  display: grid;
  grid-template-columns: auto;
  grid-template-rows: 1fr 1fr;
  justify-content: center;
  margin-bottom: 20px;
}
</style>