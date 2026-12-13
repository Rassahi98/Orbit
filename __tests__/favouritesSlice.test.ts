import reducer, {
  hydrateFavourites,
  initialState,
  removeFavourite,
  toggleFavourite,
} from '../src/features/favourites/favouritesSlice';
import type { Article } from '../src/features/articles/types';

const article = (id: number): Article => ({
  id,
  title: `Article ${id}`,
  url: `https://example.com/${id}`,
  imageUrl: `https://example.com/${id}.jpg`,
  newsSite: 'Example',
  summary: 'Summary',
  publishedAt: '2026-12-11T08:30:00Z',
});

describe('favouritesSlice', () => {
  it('adds an article when toggled the first time', () => {
    const state = reducer(initialState, toggleFavourite(article(1)));
    expect(state.items.map(i => i.id)).toEqual([1]);
  });

  it('removes an article when toggled again', () => {
    let state = reducer(initialState, toggleFavourite(article(1)));
    state = reducer(state, toggleFavourite(article(1)));
    expect(state.items).toHaveLength(0);
  });

  it('puts the newest favourite first and never duplicates', () => {
    let state = reducer(initialState, toggleFavourite(article(1)));
    state = reducer(state, toggleFavourite(article(2)));
    expect(state.items.map(i => i.id)).toEqual([2, 1]);
  });

  it('removes by id', () => {
    let state = reducer(initialState, toggleFavourite(article(1)));
    state = reducer(state, toggleFavourite(article(2)));
    state = reducer(state, removeFavourite(1));
    expect(state.items.map(i => i.id)).toEqual([2]);
  });

  it('hydrates persisted items', () => {
    const state = reducer(
      initialState,
      hydrateFavourites.fulfilled([article(5)], 'req', undefined),
    );
    expect(state.items.map(i => i.id)).toEqual([5]);
    expect(state.hydrated).toBe(true);
  });
});
