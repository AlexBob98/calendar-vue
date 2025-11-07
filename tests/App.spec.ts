import { describe, it, expect, beforeEach } from '@jest/globals';
import { mount } from '@vue/test-utils';
import { createPinia, setActivePinia } from 'pinia';
import App from '@/App.vue';

describe('App.vue', () => {
  beforeEach(() => {
    setActivePinia(createPinia());
  });

  it('рендерится без ошибок', () => {
    const wrapper = mount(App);
    expect(wrapper.exists()).toBe(true);
  });

  it('включает компонент календаря', () => {
    const wrapper = mount(App);
    expect(wrapper.html()).toContain('class="calendar"');
  });
});