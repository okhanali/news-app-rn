import React, { FC } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { ButtonStyle } from '../../style/buttonStyle';
import { LoginTypes } from '../../types/loginTypes';

const LoginButton: FC<LoginTypes> = ({ onPress }) => {
  return (
    <View style={styles.container}>
      <TouchableOpacity style={ButtonStyle.loginBtn} onPress={onPress}>
        <Text style={ButtonStyle.loginBtnText}>Giriş</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    marginTop: 40,
  },
});
export default LoginButton;
