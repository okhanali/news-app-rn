import React, { FC } from 'react';
import { Image, StyleSheet, Text, View } from 'react-native';
import { NewsItem } from '../../types/news';
import { RouteProp, useRoute } from '@react-navigation/native';
import { heightScreen, widthScreen } from '../../utils/screen';

type ParamList = {
  Detail: { newsItem: NewsItem };
};

const Detail: FC = () => {
  const route = useRoute<RouteProp<ParamList, 'Detail'>>();
  const { newsItem } = route.params;
  return (
    <View style={styles.container}>
      <Image
        source={{ uri: newsItem.image }}
        height={heightScreen - 650}
        width={widthScreen}
      />
      <View style={styles.detailTextContainer}>
        <Text style={styles.detailTitle}>{newsItem.title}</Text>
        <Text style={styles.detailDesc}>{newsItem.description}</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 30,
  },
  detailTextContainer: {
    flex: 1,
    marginVertical: 20,
    paddingHorizontal: 30,
    gap: 10,
  },
  detailTitle: {
    fontSize: 30,
    fontWeight: '700',
  },
  detailDesc: {
    fontWeight: '300',
    lineHeight: 30,
  },
});
export default Detail;
