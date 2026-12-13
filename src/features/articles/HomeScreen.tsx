import React from 'react';
import { FlatList, RefreshControl, StyleSheet, View } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { HomeStackParamList } from '../../app/navigationTypes';
import { StateView } from '../../components/StateView';
import { colors, spacing } from '../../theme';
import { ArticleCard } from './ArticleCard';
import { useGetArticlesQuery } from './articlesApi';

type Props = NativeStackScreenProps<HomeStackParamList, 'Home'>;

export function HomeScreen({ navigation }: Props) {
  const { data, isLoading, isFetching, isError, refetch } =
    useGetArticlesQuery();

  if (isLoading) {
    return <StateView loading />;
  }
  if (isError) {
    return (
      <StateView
        icon="alert-triangle"
        title="Couldn't load space news"
        message="Check your connection and try again."
        actionLabel="Retry"
        onAction={refetch}
      />
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={data}
        keyExtractor={item => String(item.id)}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <ArticleCard
            article={item}
            onPress={id => navigation.navigate('Details', { id })}
          />
        )}
        refreshControl={
          <RefreshControl
            refreshing={isFetching}
            onRefresh={() => {
              refetch();
            }}
            tintColor={colors.primary}
          />
        }
        ListEmptyComponent={
          <StateView
            icon="inbox"
            title="No articles yet"
            message="Pull down to refresh."
          />
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  list: { padding: spacing.md, flexGrow: 1 },
});
