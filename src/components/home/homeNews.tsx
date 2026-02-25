import React, { FC, useEffect, useState } from 'react';
import { ActivityIndicator, FlatList, StyleSheet, View } from 'react-native';
import NewsList from './newsList';
import { NewsItem } from '../../types/news';
import { collection, doc, getDocs, query } from 'firebase/firestore';
import { db } from '../../data/firebase';

const HomeNews: FC = () => {
  const [news, setNews] = useState<NewsItem[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  const fetchNews = async () => {
    try {
      setLoading(true);
      const newRef = collection(db, 'Haberler');

      const querySnapshot = await getDocs(newRef);

      const fetchedNews = querySnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data(),
      })) as NewsItem[];

      setNews(fetchedNews);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchNews();
  }, []);

  if (loading) {
    return (
      <View>
        <ActivityIndicator size="large" color="#0000ff" />
      </View>
    );
  }
  return (
    <View style={styles.container}>
      <FlatList
        data={news}
        keyExtractor={item => item.id}
        renderItem={({ item }) => <NewsList item={item} />}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        onRefresh={fetchNews}
        refreshing={loading}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  listContent: {
    padding: 15,
    paddingBottom: 30,
  },
});

export default HomeNews;
