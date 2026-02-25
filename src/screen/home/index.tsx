import React, { FC } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import HomeNews from '../../components/home/homeNews';

interface Props {}

const Home: FC<Props> = () => {
  return (
    <View style={styles.container}>
      <Text style={{ fontSize: 28, fontWeight: 'bold' }}>Gündem Haberler</Text>
      <HomeNews />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 40,
    backgroundColor: '#e1e1e1',
  },
});
export default Home;
