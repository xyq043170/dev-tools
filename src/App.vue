<script setup lang="ts">
import { RouterView, useRoute } from 'vue-router';
import { NGlobalStyle, NMessageProvider, NNotificationProvider, darkTheme } from 'naive-ui';
import { darkThemeOverrides, lightThemeOverrides } from './themes';
import { layouts } from './layouts';
import { useStyleStore } from './stores/style.store';

const route = useRoute();
const layout = computed(() => route?.meta?.layout ?? layouts.base);
const styleStore = useStyleStore();

const theme = computed(() => (styleStore.isDarkTheme ? darkTheme : null));
const themeOverrides = computed(() => (styleStore.isDarkTheme ? darkThemeOverrides : lightThemeOverrides));

const { availableLocales, locale } = useI18n();
const storedLocale = useStorage('locale', locale.value);

syncRef(
  locale,
  storedLocale,
);

function applyToolMatrixTheme(value: unknown) {
  if (value !== 'light' && value !== 'dark') return;
  styleStore.isDarkTheme = value === 'dark';
  document.documentElement.dataset.theme = value;
  document.documentElement.style.colorScheme = value;
}

function applyToolMatrixLanguage(value: unknown) {
  if (typeof value !== 'string' || !availableLocales.includes(value)) return;
  locale.value = value;
  storedLocale.value = value;
  document.documentElement.lang = value === 'zh' ? 'zh-CN' : value;
}

function handleToolMatrixMessage(event: MessageEvent) {
  if (event.data?.type === 'tool-matrix-theme') {
    applyToolMatrixTheme(event.data.theme);
  }
  if (event.data?.type === 'tool-matrix-language') {
    applyToolMatrixLanguage(event.data.language);
  }
}

onMounted(() => window.addEventListener('message', handleToolMatrixMessage));
onBeforeUnmount(() => window.removeEventListener('message', handleToolMatrixMessage));
</script>

<template>
  <n-config-provider :theme="theme" :theme-overrides="themeOverrides">
    <NGlobalStyle />
    <NMessageProvider placement="bottom">
      <NNotificationProvider placement="bottom-right">
        <component :is="layout">
          <RouterView />
        </component>
      </NNotificationProvider>
    </NMessageProvider>
  </n-config-provider>
</template>

<style>
body {
  min-height: 100%;
  margin: 0;
  padding: 0;
  background: #f6f4ef;
}

html.dark body {
  background: #151412;
}

html {
  height: 100%;
  margin: 0;
  padding: 0;
}

* {
  box-sizing: border-box;
}

html.tool-matrix-embedded body {
  overflow: hidden;
}
</style>
