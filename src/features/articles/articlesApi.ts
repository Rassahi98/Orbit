import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { mapArticle } from './articleMapper';
import type { Article, ArticlesResponse, ApiArticle } from './types';

export const articlesApi = createApi({
  reducerPath: 'articlesApi',
  baseQuery: fetchBaseQuery({
    baseUrl: 'https://api.spaceflightnewsapi.net/v4/',
  }),
  endpoints: builder => ({
    getArticles: builder.query<Article[], void>({
      query: () => 'articles/?limit=30&ordering=-published_at',
      transformResponse: (response: ArticlesResponse) =>
        response.results.map(mapArticle),
    }),
    // Details screen receives only an id and loads its own data.
    getArticleById: builder.query<Article, number>({
      query: id => `articles/${id}/`,
      transformResponse: (response: ApiArticle) => mapArticle(response),
    }),
  }),
});

export const { useGetArticlesQuery, useGetArticleByIdQuery } = articlesApi;
