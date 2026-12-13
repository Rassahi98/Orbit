import { formatDate } from '../src/utils/format';
import {
  buildItemLink,
  buildShareMessage,
} from '../src/features/articles/share';
import { mapArticle } from '../src/features/articles/articleMapper';

describe('formatDate', () => {
  it('formats ISO dates', () => {
    expect(formatDate('2026-12-11T08:30:00Z')).toBe('11 Dec 2026');
  });
  it('returns empty string for invalid input', () => {
    expect(formatDate('not a date')).toBe('');
  });
});

describe('deep link + share', () => {
  it('builds the deep link for an item id', () => {
    expect(buildItemLink(42)).toBe('orbit://item/42');
  });

  it('includes the deep link in the share message', () => {
    const message = buildShareMessage({
      id: 7,
      title: 'Launch day',
      url: 'https://example.com/launch',
      imageUrl: '',
      newsSite: 'Example',
      summary: '',
      publishedAt: '',
    });
    expect(message).toContain('orbit://item/7');
    expect(message).toContain('Launch day');
  });
});

describe('mapArticle', () => {
  it('maps API snake_case to app camelCase', () => {
    expect(
      mapArticle({
        id: 1,
        title: 'T',
        url: 'u',
        image_url: 'i',
        news_site: 'n',
        summary: 's',
        published_at: 'p',
      }),
    ).toEqual({
      id: 1,
      title: 'T',
      url: 'u',
      imageUrl: 'i',
      newsSite: 'n',
      summary: 's',
      publishedAt: 'p',
    });
  });
});
