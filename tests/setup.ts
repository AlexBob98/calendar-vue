import { config } from '@vue/test-utils';
import { createPinia, setActivePinia } from 'pinia';

setActivePinia(createPinia());

config.global.config.warnHandler = () => {};
