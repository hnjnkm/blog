export const sections = {
  latest: 'latest',
  tech: 'tech',
  living: 'living',
  appliance: 'appliance',
  guides: 'guides',
  deals: 'deals',
} as const;

export type Section = keyof typeof sections;
