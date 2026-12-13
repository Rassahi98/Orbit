import { Share } from 'react-native';
import type { Article } from './types';

export const DEEP_LINK_SCHEME = 'orbit://';

export function buildItemLink(id: number): string {
  return `${DEEP_LINK_SCHEME}item/${id}`;
}

export function buildShareMessage(article: Article): string {
  return `${article.title}\n\nOpen in Orbit: ${buildItemLink(
    article.id,
  )}\nSource: ${article.url}`;
}

export function shareArticle(article: Article) {
  return Share.share({
    title: article.title,
    message: buildShareMessage(article),
  });
}
