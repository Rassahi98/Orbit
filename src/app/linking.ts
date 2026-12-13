import type { LinkingOptions } from '@react-navigation/native';
import { DEEP_LINK_SCHEME } from '../features/articles/share';
import type { RootStackParamList } from './navigationTypes';

// orbit://item/123  ->  Main > HomeTab > Details { id: 123 }
export const linking: LinkingOptions<RootStackParamList> = {
  prefixes: [DEEP_LINK_SCHEME],
  config: {
    screens: {
      Main: {
        screens: {
          HomeTab: {
            initialRouteName: 'Home',
            screens: {
              Details: { path: 'item/:id', parse: { id: Number } },
            },
          },
        },
      },
    },
  },
};
