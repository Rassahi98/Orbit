import React from 'react';
import { FlatList, StyleSheet, View } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useAppSelector } from '../../app/hooks';
import type { FavouritesStackParamList } from '../../app/navigationTypes';
import { StateView } from '../../components/StateView';
import { colors, spacing } from '../../theme';
import { ArticleCard } from '../articles/ArticleCard';

type Props = NativeStackScreenProps<FavouritesStackParamList, 'FavouritesList'>;

export function FavouritesScreen({ navigation }: Props) {
  const items = useAppSelector(state => state.favourites.items);
  const hydrated = useAppSelector(state => state.favourites.hydrated);

  if (!hydrated) {
    return <StateView loading />;
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={items}
        keyExtractor={item => String(item.id)}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <ArticleCard
            article={item}
            onPress={id => navigation.navigate('Details', { id })}
          />
        )}
        ListEmptyComponent={
          <StateView
            icon="heart"
            title="No favourites yet"
            message="Tap the heart on any article to save it here."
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
