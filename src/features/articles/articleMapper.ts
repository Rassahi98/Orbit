import type { ApiArticle, Article } from './types';

export function mapArticle(api: ApiArticle): Article {
  return {
    id: api.id,
    title: api.title,
    url: api.url,
    imageUrl: api.image_url,
    newsSite: api.news_site,
    summary: api.summary,
    publishedAt: api.published_at,
  };
}
