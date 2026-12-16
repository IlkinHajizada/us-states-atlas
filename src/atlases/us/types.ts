import type { Content } from '@/i18n/types';
import type ui from './ui/az';

export type UsUi = typeof ui;
export type UsContent = Content<UsUi['own']>;
