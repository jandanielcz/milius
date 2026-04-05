<script setup lang="ts">

import TaskList from "@/components/TaskList.vue";


</script>

<template>
  <main>
    <Suspense>
      <TaskList />
      <template #fallback>
        Loading...
      </template>
    </Suspense>

  </main>
</template>
