import { Language, Translations } from '../types';
import { en } from './en';
import { hi } from './hi';
import { mr } from './mr';

export const translations: Record<Language, Translations> = {
  en,
  hi,
  mr,
};

export { en, hi, mr };
