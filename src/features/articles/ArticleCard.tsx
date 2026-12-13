import React from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { colors, radius, spacing, typography } from '../../theme';
import { formatDate } from '../../utils/format';
import { FavouriteButton } from '../favourites/FavouriteButton';
import type { Article } from './types';

interface Props {
  article: Article;
  onPress: (id: number) => void;
}

export function ArticleCard({ article, onPress }: Props) {
  return (
    <Pressable
      testID={`article-${article.id}`}
      accessibilityRole="button"
      accessibilityLabel={`Open article: ${article.title}`}
      onPress={() => onPress(article.id)}
      style={({ pressed }) => [styles.card, pressed && styles.pressed]}
    >
      <Image
        source={{ uri: article.imageUrl }}
        style={styles.image}
        resizeMode="cover"
        accessibilityIgnoresInvertColors
      />
      <View style={styles.body}>
        <Text style={styles.title} numberOfLines={2}>
          {article.title}
        </Text>
        <Text style={styles.summary} numberOfLines={2}>
          {article.summary}
        </Text>
        <View style={styles.footer}>
          <Text style={styles.meta} numberOfLines={1}>
            {article.newsSite} · {formatDate(article.publishedAt)}
          </Text>
          <FavouriteButton article={article} />
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    overflow: 'hidden',
    marginBottom: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
  },
  pressed: { opacity: 0.85 },
  image: {
    width: '100%',
    aspectRatio: 16 / 9,
    backgroundColor: colors.surfaceAlt,
  },
  body: { padding: spacing.md, gap: spacing.xs },
  title: { ...typography.heading, color: colors.text },
  summary: { ...typography.body, color: colors.textMuted },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: spacing.xs,
  },
  meta: { ...typography.caption, color: colors.textMuted, flex: 1 },
});
