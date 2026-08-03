<script lang="ts" setup>
import { NIcon } from 'naive-ui';

import { RouterLink } from 'vue-router';
import { Heart, Home2, Menu2 } from '@vicons/tabler';

import { storeToRefs } from 'pinia';
import HeroGradient from '../assets/hero-gradient.svg?component';
import MenuLayout from '../components/MenuLayout.vue';
import NavbarButtons from '../components/NavbarButtons.vue';
import { useStyleStore } from '@/stores/style.store';
import { config } from '@/config';
import type { ToolCategory } from '@/tools/tools.types';
import { useToolStore } from '@/tools/tools.store';
import { useTracker } from '@/modules/tracker/tracker.services';
import CollapsibleToolMenu from '@/components/CollapsibleToolMenu.vue';

const styleStore = useStyleStore();
const params = new URLSearchParams(window.location.search);
const isEmbedded = window.self !== window.top || params.get('embedded') === '1';
const version = config.app.version;
const commitSha = config.app.lastCommitSha.slice(0, 7);

const { tracker } = useTracker();
const { t, locale } = useI18n();

const toolStore = useToolStore();
const { favoriteTools, toolsByCategory } = storeToRefs(toolStore);

const tools = computed<ToolCategory[]>(() => [
  ...(favoriteTools.value.length > 0 ? [{ name: t('tools.categories.favorite-tools'), components: favoriteTools.value }] : []),
  ...toolsByCategory.value,
]);
</script>

<template>
  <MenuLayout class="menu-layout" :class="{ isSmallScreen: styleStore.isSmallScreen, embedded: isEmbedded }">
    <template #sider>
      <RouterLink v-if="!isEmbedded" to="/" class="hero-wrapper">
        <HeroGradient class="gradient" />
      </RouterLink>

      <div class="sider-content">
        <div v-if="styleStore.isSmallScreen && !isEmbedded" flex flex-col items-center>
          <locale-selector w="90%" />

          <div flex justify-center>
            <NavbarButtons />
          </div>
        </div>

        <CollapsibleToolMenu :tools-by-category="tools" :hide-category-headings="isEmbedded" />

        <div v-if="!isEmbedded" class="footer">
          <div>
            IT-Tools

            <c-link target="_blank" rel="noopener" :href="`https://github.com/CorentinTh/it-tools/tree/v${version}`">
              v{{ version }}
            </c-link>

            <template v-if="commitSha && commitSha.length > 0">
              -
              <c-link
                target="_blank"
                rel="noopener"
                type="primary"
                :href="`https://github.com/CorentinTh/it-tools/tree/${commitSha}`"
              >
                {{ commitSha }}
              </c-link>
            </template>
          </div>
          <div>
            © {{ new Date().getFullYear() }}
            <c-link target="_blank" rel="noopener" href="https://corentin.tech?utm_source=it-tools&utm_medium=footer">
              Corentin Thomasset
            </c-link>
          </div>
        </div>
      </div>
    </template>

    <template #content>
      <header v-if="!isEmbedded" class="matrix-brand-bar">
        <a class="matrix-brand" href="https://www.gotoolmatrix.com/">
          <span class="matrix-brand-mark">S</span>
          <strong>Smart Tool Matrix</strong>
        </a>
        <span class="matrix-brand-section">Developer Tools</span>
        <a class="matrix-main-return" href="https://www.gotoolmatrix.com/">
          <span aria-hidden="true">←</span>
          <span class="matrix-main-return-long">{{ locale.startsWith('zh') ? '返回主站' : 'Back to main site' }}</span>
          <span class="matrix-main-return-short">{{ locale.startsWith('zh') ? '主站' : 'Main' }}</span>
        </a>
        <RouterLink class="matrix-brand-home" to="/">
          {{ locale.startsWith('zh') ? '开发者工具' : 'All developer tools' }}
        </RouterLink>
      </header>
      <div flex items-center justify-center gap-2>
        <c-button
          circle
          variant="text"
          :aria-label="$t('home.toggleMenu')"
          @click="styleStore.isMenuCollapsed = !styleStore.isMenuCollapsed"
        >
          <NIcon size="25" :component="Menu2" />
        </c-button>

        <c-tooltip :tooltip="$t('home.home')" position="bottom">
          <c-button to="/" circle variant="text" :aria-label="$t('home.home')">
            <NIcon size="25" :component="Home2" />
          </c-button>
        </c-tooltip>

        <c-tooltip :tooltip="$t('home.uiLib')" position="bottom">
          <c-button v-if="config.app.env === 'development'" to="/c-lib" circle variant="text" :aria-label="$t('home.uiLib')">
            <icon-mdi:brush-variant text-20px />
          </c-button>
        </c-tooltip>

        <command-palette />

        <locale-selector v-if="!styleStore.isSmallScreen && !isEmbedded" />

        <div>
          <NavbarButtons v-if="!styleStore.isSmallScreen && !isEmbedded" />
        </div>

        <c-tooltip v-if="!isEmbedded" position="bottom" :tooltip="$t('home.support')">
          <c-button
            round
            href="https://www.buymeacoffee.com/cthmsst"
            rel="noopener"
            target="_blank"
            class="support-button"
            :bordered="false"
            @click="() => tracker.trackEvent({ eventName: 'Support button clicked' })"
          >
            {{ $t('home.buyMeACoffee') }}
            <NIcon v-if="!styleStore.isSmallScreen" :component="Heart" ml-2 />
          </c-button>
        </c-tooltip>
      </div>
      <slot />
    </template>
  </MenuLayout>
</template>

<style lang="less" scoped>
// ::v-deep(.n-layout-scroll-container) {
//     @percent: 4%;
//     @position: 25px;
//     @size: 50px;
//     @color: #eeeeee25;
//     background-image: radial-gradient(@color @percent, transparent @percent),
//         radial-gradient(@color @percent, transparent @percent);
//     background-position: 0 0, @position @position;
//     background-size: @size @size;
// }

.support-button {
  background: linear-gradient(48deg, #1d4ed8 0%, #2563eb 60%, #0891b2 100%);
  color: #fff !important;
  transition: padding ease 0.2s !important;

  &:hover {
    color: #fff;
    padding-left: 30px;
    padding-right: 30px;
  }
}

.matrix-brand-bar {
  position: sticky;
  top: 0;
  z-index: 30;
  height: 64px;
  margin: -20px -20px 16px;
  padding: 0 24px;
  display: flex;
  align-items: center;
  gap: 12px;
  border-bottom: 1px solid var(--n-border-color);
  background: color-mix(in srgb, var(--n-color) 86%, transparent);
  backdrop-filter: blur(18px);
}

.matrix-brand { display: inline-flex; align-items: center; gap: 10px; color: inherit; text-decoration: none; }
.matrix-brand-mark { display: grid; width: 34px; height: 34px; place-items: center; border-radius: 10px; color: #fff; font-weight: 800; background: linear-gradient(135deg, #2563eb, #0891b2); }
.matrix-brand-section { padding: 5px 10px; border: 1px solid var(--n-border-color); border-radius: 999px; color: var(--n-text-color-3); font-size: 12px; font-weight: 700; }
.matrix-brand-home { margin-left: auto; color: var(--n-text-color-3); font-size: 14px; font-weight: 650; text-decoration: none; }
.matrix-brand-home:hover { color: #3b82f6; }
.matrix-main-return { display: inline-flex; align-items: center; gap: 6px; padding: 8px 12px; border: 1px solid color-mix(in srgb, #3b82f6 48%, var(--n-border-color)); border-radius: 12px; color: #3b82f6; background: color-mix(in srgb, #3b82f6 10%, transparent); font-size: 13px; font-weight: 700; line-height: 1; text-decoration: none; }
.matrix-main-return:hover { border-color: #3b82f6; background: color-mix(in srgb, #3b82f6 16%, transparent); }
.matrix-main-return-short { display: none; }

@media (max-width: 640px) {
  .matrix-brand-section { display: none; }
  .matrix-main-return-long { display: none; }
  .matrix-main-return-short { display: inline; }
}

.footer {
  text-align: center;
  color: #838587;
  margin-top: 20px;
  padding: 20px 0;
}

.sider-content {
  padding-top: 160px;
  padding-bottom: 200px;
}

.embedded .sider-content {
  padding-top: 12px;
  padding-bottom: 40px;
}

.hero-wrapper {
  position: absolute;
  display: block;
  left: 0;
  width: 100%;
  z-index: 10;
  overflow: hidden;

  .gradient {
    margin-top: -65px;
  }

}
</style>
