import DefaultTheme from 'vitepress/theme';
import type { Theme } from 'vitepress';
import RnPhone from './RnPhone.vue';
import './custom.css';

const theme: Theme = {
  extends: DefaultTheme,
  enhanceApp({ app }) {
    app.component('RnPhone', RnPhone);
  },
};

export default theme;
