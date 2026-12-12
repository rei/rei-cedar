import { mount } from '../../../../test/vue-jest-style-workaround.js';
import CdrQuote from '../CdrQuote.vue';

describe('CdrQuote', () => {
  describe('default component', () => {
    let wrapper;
    beforeEach(() => {
      wrapper = mount(CdrQuote, {
        props: {
          tag: 'aside',
          summary: 'This is the summary',
          citation: 'This is the citation',
        },
      });
    });

    it('renders correctly', () => {
      expect(wrapper.element).toMatchSnapshot();
    });
  });

  it('uses phrasing content for inline quote summaries', () => {
    const wrapper = mount(CdrQuote, {
      props: { tag: 'q', summary: 'An inline quote', citation: 'Author' },
    });

    expect(wrapper.element.tagName).toBe('Q');
    expect(wrapper.find('p').exists()).toBe(false);
    expect(wrapper.find('span').text()).toBe('An inline quote');
    expect(wrapper.find('cite').text()).toBe('Author');
  });

  describe('pullquote', () => {
    let wrapper;
    beforeEach(() => {
      wrapper = mount(CdrQuote, {
        props: {
          summary: 'This is the pull summary',
          citation: 'This is the pull citation',
          modifier: 'pull',
        },
      });
    });

    it('renders correctly', () => {
      expect(wrapper.element).toMatchSnapshot();
    });
  });
});
