import texts from 'virtual:atlas/texts/en';
import type { Content } from '../types';
import ui from './ui';

export default { ui, ...texts } satisfies Content;
