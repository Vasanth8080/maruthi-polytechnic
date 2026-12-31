import type { PageContent } from './types';
import { polytechnicPages } from './polytechnic';
import { collegePages } from './college';

export const pages: PageContent[] = [...polytechnicPages, ...collegePages];
