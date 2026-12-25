import type { DashStatus } from '@/components/dash/StatusBadge.vue';

/** Sample rows so every screen has something to show. Replace with your API. */
export type Item = {
    id: number;
    name: string;
    owner: string;
    region: string;
    status: DashStatus;
    usage: number;
    storage: number;
    updated: string;
    environment: 'production' | 'staging' | 'development';
};

const names = ['atlas', 'beacon', 'cobalt', 'delta', 'ember', 'fjord', 'granite', 'harbor', 'iris', 'juniper', 'kestrel', 'lumen', 'maple', 'nimbus', 'onyx', 'pylon', 'quartz', 'raven', 'sierra', 'tundra', 'umber', 'vertex', 'willow', 'xenon', 'yarrow', 'zephyr', 'aurora', 'basalt', 'cedar', 'dune'];
const owners = ['Alex Morgan', 'Sam Lee', 'Priya Shah', 'Jordan Kim', 'Chris Diaz'];
const regions = ['London', 'Frankfurt', 'New York', 'Singapore', 'Sydney'];
const statuses: DashStatus[] = ['live', 'live', 'live', 'deploying', 'live', 'pending', 'live', 'down', 'live', 'stopped'];
const environments: Item['environment'][] = ['production', 'production', 'staging', 'development'];

export const items: Item[] = names.map((name, index) => ({
    id: index + 1,
    name,
    owner: owners[index % owners.length]!,
    region: regions[(index * 3) % regions.length]!,
    status: statuses[index % statuses.length]!,
    usage: (index * 37 + 11) % 97,
    storage: ((index * 53) % 900) + 40,
    updated: `${(index % 23) + 1} hours ago`,
    environment: environments[index % environments.length]!,
}));

export const activity = [
    { id: 1, who: 'Alex Morgan', what: 'created', target: 'atlas', when: '2 minutes ago' },
    { id: 2, who: 'Sam Lee', what: 'updated', target: 'beacon', when: '14 minutes ago' },
    { id: 3, who: 'Priya Shah', what: 'invited', target: 'jordan@example.com', when: '1 hour ago' },
    { id: 4, who: 'Jordan Kim', what: 'deleted', target: 'old-staging', when: '3 hours ago' },
    { id: 5, who: 'Chris Diaz', what: 'restored', target: 'cobalt', when: 'Yesterday' },
    { id: 6, who: 'Alex Morgan', what: 'changed the plan of', target: 'the workspace', when: '2 days ago' },
];
