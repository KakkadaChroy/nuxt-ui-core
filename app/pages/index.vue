<template>
  <div>
    <div class="min-h-screen flex justify-center items-center">
      <LazyUButton
        type="button"
        color="info"
        label="Index Page"
        variant="outline"
        :loading="loading"
        :disabled="loading"
        @click="toggleLoading()"
        size="xl"/>
    </div>
  </div>
</template>
<script setup lang="ts">

const loading = ref(false);

const toggleLoading = () => {
  loading.value = true;
  setTimeout(() => {
    loading.value = false;
  }, 1000)
};

</script>
