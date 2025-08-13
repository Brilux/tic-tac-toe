import { mount } from '@vue/test-utils';
import { describe, it, expect } from 'vitest';
import TicTacToeCell from '../TicTacToeCell.vue';

describe('TicTacToeCell', () => {
    it('renders the cell value correctly', () => {
        const wrapper = mount(TicTacToeCell, {
            props: {
                cellValue: 'X',
                disabled: false,
            },
        });
        expect(wrapper.text()).toContain('X');
    });

    it('emits "cell-click" event when clicked and not disabled', async () => {
        const wrapper = mount(TicTacToeCell, {
            props: {
                cellValue: null,
                disabled: false,
            },
        });
        await wrapper.trigger('click');
        expect(wrapper.emitted()).toHaveProperty('cell-click');
    });

    it('does not emit "cell-click" event when disabled', async () => {
        const wrapper = mount(TicTacToeCell, {
            props: {
                cellValue: null,
                disabled: true,
            },
        });
        await wrapper.trigger('click');
        expect(wrapper.emitted('cell-click')).toBeUndefined();
    });
});
