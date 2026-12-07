import { umamiConfig } from '$lib/server/umami';
import type { LayoutServerLoad } from './$types';

export const trailingSlash = 'always';

export const load: LayoutServerLoad = () => ({ umami: umamiConfig() });
