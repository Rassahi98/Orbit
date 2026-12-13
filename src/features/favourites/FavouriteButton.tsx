import React from 'react';
import { Pressable, StyleSheet } from 'react-native';
import { useAppDispatch, useAppSelector } from '../../app/hooks';
import { Icon } from '../../components/Icon';
import { colors, radius, TOUCH_TARGET } from '../../theme';
import type { Article } from '../articles/types';
import { toggleFavourite } from './favouritesSlice';

export function FavouriteButton({ article }: { article: Article }) {
  const dispatch = useAppDispatch();
  const isFavourite = useAppSelector(state =>
    state.favourites.items.some(i => i.id === article.id),
  );
  return (
    <Pressable
      testID={`favourite-${article.id}`}
      accessibilityRole="button"
      accessibilityLabel={
        isFavourite ? 'Remove from favourites' : 'Add to favourites'
      }
      accessibilityState={{ selected: isFavourite }}
      hitSlop={4}
      onPress={() => dispatch(toggleFavourite(article))}
      style={[styles.button, isFavourite && styles.active]}
    >
      <Icon name="heart" color={isFavourite ? colors.danger : colors.text} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    width: TOUCH_TARGET,
    height: TOUCH_TARGET,
    borderRadius: radius.lg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  active: { backgroundColor: 'rgba(255,107,107,0.15)' },
});
