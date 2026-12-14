<script setup lang="ts">
import { computed, onMounted, ref } from 'vue';
import { useData } from 'vitepress';

const props = defineProps<{
  /** Example id from the React Native demo, for example `rn-datagrid`. */
  example: string;
  /** Page of the React Native playground that shows this example. */
  page: string;
  /** Accessible name of the preview. */
  title: string;
}>();

const { isDark } = useData();
// The demo runs on the Vite preview port while the docs run locally; in production it sits under /react-native/.
const origin = ref('https://d7ui.com/react-native');
onMounted(() => {
  if (['localhost', '127.0.0.1'].includes(window.location.hostname)) origin.value = 'http://localhost:4176';
});
const src = computed(
  () => `${origin.value}/?embed=1&example=${encodeURIComponent(props.example)}&theme=${isDark.value ? 'dark' : 'light'}`,
);
const playground = computed(() => `${origin.value}/playground/${props.page}`);
</script>

<template>
  <figure class="rn-phone">
    <iframe :src="src" :title="title" loading="lazy" class="rn-phone__frame" />
    <figcaption class="rn-phone__caption">
      Live preview, running the real component.
      <a :href="playground" target="_blank" rel="noopener">Open in the playground</a>
    </figcaption>
  </figure>
</template>

<style scoped>
.rn-phone {
  margin: 1.25rem 0;
  padding: 1rem;
  border: 1px solid var(--vp-c-divider);
  border-radius: 12px;
  background: var(--vp-c-bg-soft);
  text-align: center;
}
.rn-phone__frame {
  display: block;
  width: 100%;
  max-width: 460px;
  height: 640px;
  margin: 0 auto;
  border: 0;
  background: transparent;
}
.rn-phone__caption {
  margin-top: 0.5rem;
  font-size: 0.85rem;
  color: var(--vp-c-text-2);
}
</style>
