import React, { FC } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import LoginInput from '../../components/login/textInput';
import AppColor from '../../style/color';

const Login: FC = () => {
  return (
    <View style={styles.container}>
      <Text
        style={{
          fontSize: 40,
          textAlign: 'center',
          color: 'white',
          fontWeight: 'bold',
        }}
      >
        Haberler Bülteni Hoşgeldiniz
      </Text>
      <LoginInput />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 120,
    backgroundColor: AppColor.BACKGROUNDCOLOR,
  },
});
export default Login;
