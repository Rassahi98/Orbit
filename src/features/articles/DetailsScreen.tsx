import React from 'react';
import {
  Image,
  Linking,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useRoute, type RouteProp } from '@react-navigation/native';
import type { HomeStackParamList } from '../../app/navigationTypes';
import { Button } from '../../components/Button';
import { StateView } from '../../components/StateView';
import { colors, spacing, typography } from '../../theme';
import { formatDate } from '../../utils/format';
import { FavouriteButton } from '../favourites/FavouriteButton';
import { useGetArticleByIdQuery } from './articlesApi';
import { shareArticle } from './share';

// Home and Favourites stacks share the same Details params ({id}).
export function DetailsScreen() {
  const { params } = useRoute<RouteProp<HomeStackParamList, 'Details'>>();
  const {
    data: article,
    isLoading,
    isError,
    refetch,
  } = useGetArticleByIdQuery(params.id);

  if (isLoading) {
    return <StateView loading />;
  }
  if (isError || !article) {
    return (
      <StateView
        icon="alert-triangle"
        title="Couldn't load this article"
        message="It may have been removed, or you're offline."
        actionLabel="Retry"
        onAction={refetch}
      />
    );
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Image
        source={{ uri: article.imageUrl }}
        style={styles.image}
        resizeMode="cover"
        accessibilityIgnoresInvertColors
      />
      <View style={styles.row}>
        <Text style={styles.meta}>
          {article.newsSite} · {formatDate(article.publishedAt)}
        </Text>
        <FavouriteButton article={article} />
      </View>
      <Text style={styles.title}>{article.title}</Text>
      <Text style={styles.summary}>{article.summary}</Text>
      <View style={styles.actions}>
        <Button
          testID="share-button"
          label="Share"
          icon="share-2"
          onPress={() => shareArticle(article)}
        />
        <Button
          label="Read full article"
          icon="external-link"
          variant="ghost"
          onPress={() => Linking.openURL(article.url)}
        />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  content: { padding: spacing.md, gap: spacing.md },
  image: {
    width: '100%',
    aspectRatio: 16 / 9,
    borderRadius: 16,
    backgroundColor: colors.surfaceAlt,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  meta: { ...typography.caption, color: colors.textMuted, flex: 1 },
  title: { ...typography.title, color: colors.text },
  summary: { ...typography.body, color: colors.textMuted },
  actions: { gap: spacing.sm, marginTop: spacing.sm },
});
