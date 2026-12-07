import { routes } from './routes';

describe('routes', () => {
    it('does not expose the unfinished Free Play page', () => {
        const paths = routes.map(route => route.path);

        expect(paths).not.toContain('games/freeplay');
    });
});
