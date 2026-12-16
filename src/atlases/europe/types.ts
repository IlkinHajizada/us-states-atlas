import type { Content } from '@/i18n/types';
import type ui from './ui/az';

export type EuropeUi = typeof ui;
export type EuropeContent = Content<EuropeUi['own']>;
