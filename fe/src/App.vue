<script setup lang="ts">
import { RouterView } from 'vue-router'
import CreateTaskButton from "@/components/buttons/CreateTaskButton.vue";
import Logo from "@/components/Logo.vue";


</script>

<template>
  <header>
    <div class="wrapper">
      <aside>
        <header>
          <Logo />
        </header>
        <nav>
          <CreateTaskButton  />
        </nav>
      </aside>
      <RouterView />
    </div>
  </header>


</template>
