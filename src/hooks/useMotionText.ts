import { motionText } from '@/content/motionText';
import { useLang } from './useLang';

export const useMotionText = () => motionText[useLang()];
