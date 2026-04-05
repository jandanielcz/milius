<script setup lang="ts">
import { RouterView } from 'vue-router'
import CreateTaskButton from "@/components/buttons/CreateTaskButton.vue";
import Logo from "@/components/Logo.vue";
import Filters from "@/components/Filters.vue";


</script>

<template>
  <header>
    <div class="wrapper">
      <aside>
        <header>
          <Logo />
        </header>
        <Filters />
        <nav>
          <CreateTaskButton  />
        </nav>
      </aside>
      <RouterView />
    </div>
  </header>


</template>
