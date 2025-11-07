import { describe, it, expect, beforeEach } from '@jest/globals';
import { mount } from '@vue/test-utils';
import { createPinia, setActivePinia } from 'pinia';
import Calendar from '@/components/Calendar.vue';

describe('Calendar.vue', () => {
  beforeEach(() => {
    setActivePinia(createPinia());
  });

  it('рендерит компонент календаря', () => {
    const wrapper = mount(Calendar);
    expect(wrapper.find('.calendar').exists()).toBe(true);
  });

  it('отображает заголовок с текущим месяцем и годом', () => {
    const wrapper = mount(Calendar);
    const header = wrapper.find('.calendar-header h2');
    expect(header.exists()).toBe(true);
    expect(header.text().length).toBeGreaterThan(0);
  });

  it('отображает все дни недели', () => {
    const wrapper = mount(Calendar);
    const dayNames = wrapper.findAll('.day-name');
    expect(dayNames.length).toBe(7);
    expect(dayNames[0].text()).toBe('Пн');
    expect(dayNames[6].text()).toBe('Вс');
  });

  it('отображает дни месяца', () => {
    const wrapper = mount(Calendar);
    const days = wrapper.findAll('.day');
    expect(days.length).toBeGreaterThanOrEqual(28);
  });

  it('переключается на следующий месяц при клике на кнопку', async () => {
    const wrapper = mount(Calendar);
    const initialMonth = wrapper.find('.calendar-header h2').text();
    const nextButton = wrapper.findAll('.calendar-header button')[1];

    await nextButton.trigger('click');
    await wrapper.vm.$nextTick();

    const newMonth = wrapper.find('.calendar-header h2').text();
    expect(newMonth).not.toBe(initialMonth);
  });

  it('переключается на предыдущий месяц при клике на кнопку', async () => {
    const wrapper = mount(Calendar);
    const initialMonth = wrapper.find('.calendar-header h2').text();
    const prevButton = wrapper.findAll('.calendar-header button')[0];

    await prevButton.trigger('click');
    await wrapper.vm.$nextTick();

    const newMonth = wrapper.find('.calendar-header h2').text();
    expect(newMonth).not.toBe(initialMonth);
  });
});
