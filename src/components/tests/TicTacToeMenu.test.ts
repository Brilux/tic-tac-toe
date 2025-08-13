import { mount } from '@vue/test-utils';
import { describe, it, expect } from 'vitest';
import TicTacToeMenu from '../TicTacToeMenu.vue';

describe('TicTacToeMenu.vue', () => {
    it('renders heading and text correctly', () => {
        const wrapper = mount(TicTacToeMenu);
        const heading = wrapper.find('h1.menu-heading');
        const text = wrapper.find('p.menu-text');
        expect(heading.exists()).toBe(true);
        expect(heading.text()).toBe('Tic Tac Toe');
        expect(text.exists()).toBe(true);
        expect(text.text()).toBe('Select Game Mode:');
    });

    it('emits "start-game" with "human" when "Player vs Player" button is clicked', async () => {
        const wrapper = mount(TicTacToeMenu);
        const buttons = wrapper.findAll('button');
        expect(buttons.length).toBeGreaterThanOrEqual(2);
        await buttons[0].trigger('click');
        const events = wrapper.emitted('start-game');
        expect(events).toBeTruthy();
        expect(events![0]).toEqual(['human']);
    });

    it('emits "start-game" with "computer" when "Player vs Computer" button is clicked', async () => {
        const wrapper = mount(TicTacToeMenu);
        const buttons = wrapper.findAll('button');
        expect(buttons.length).toBeGreaterThanOrEqual(2);
        await buttons[1].trigger('click');
        const events = wrapper.emitted('start-game');
        expect(events).toBeTruthy();
        expect(events![0]).toEqual(['computer']);
    });
});
