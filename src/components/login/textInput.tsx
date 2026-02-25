import React, { FC, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  StyleSheet,
  Text,
  TextInput,
  View,
  KeyboardAvoidingView, // Klavye açıldığında inputların kapanmaması için
  Platform,
} from 'react-native';
import { InputStyle } from '../../style/inputStyle';
import { MessageCircle, PasswordCheck } from 'iconsax-react-nativejs';
import LoginButton from './loginButton';
import { auth } from '../../data/firebase'; // Buradaki 'auth' artık initializeAuth ile geliyor
import { signInWithEmailAndPassword } from 'firebase/auth';
import { LoginTypes } from '../../types/loginTypes';
import { useNavigation, NavigationProp } from '@react-navigation/native';
import AppRouters from '../../utils/router';

const LoginInput: FC<LoginTypes> = () => {
  const [email, setEmail] = useState<string>('');
  const [password, setPassword] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);

  // Tip güvenliği için NavigationProp ekledik
  const navigation = useNavigation<NavigationProp<any>>();

  const handleSignIn = async () => {
    // Mimari kural: Önce input validasyonu
    if (!email.trim() || !password) {
      Alert.alert('Hata', 'Lütfen tüm alanları doldurunuz');
      return;
    }

    // Firebase başlatılamamışsa (Env hatası varsa) erkenden uyaralım
    if (!auth) {
      Alert.alert(
        'Sistem Hatası',
        'Firebase bağlantısı kurulamadı. Lütfen .env dosyanızı kontrol edin.',
      );
      return;
    }

    setLoading(true);

    try {
      // .trim() kullanarak email sonundaki olası boşlukları temizliyoruz
      await signInWithEmailAndPassword(auth, email.trim(), password);

      // Navigate yerine reset kullanarak login sonrası geri dönmeyi engelleyebilirsin
      navigation.reset({
        index: 0,
        routes: [{ name: AppRouters.HOME }],
      });
    } catch (error: any) {
      console.log('Auth Error Detail:', error.code); // Hata kodunu loglamak debug için daha iyidir

      let message = 'Email veya şifre hatalı';
      if (error.code === 'auth/invalid-api-key') {
        message =
          'Firebase API Anahtarı geçersiz. Yapılandırmayı kontrol edin.';
      } else if (error.code === 'auth/network-request-failed') {
        message = 'İnternet bağlantınızı kontrol edin.';
      }

      Alert.alert('Giriş Başarısız', message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={styles.container}
    >
      <View style={styles.inputWrapper}>
        <View style={styles.labelGroup}>
          <Text style={InputStyle.inputText}>Email</Text>
          <MessageCircle size={20} color="white" variant="Bold" />
        </View>
        <TextInput
          style={InputStyle.input}
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          placeholder="Email Giriniz..."
          placeholderTextColor={'#2c2929'}
          autoCapitalize="none"
          autoCorrect={false}
        />

        <View style={[styles.labelGroup, { marginTop: 20 }]}>
          <Text style={InputStyle.inputText}>Şifre</Text>
          <PasswordCheck size={20} color="white" variant="Bold" />
        </View>
        <TextInput
          style={InputStyle.input}
          value={password}
          onChangeText={setPassword}
          placeholder="Şifre Giriniz..."
          placeholderTextColor={'#2c2929'}
          secureTextEntry
        />

        {loading ? (
          <ActivityIndicator
            size="large"
            color="white"
            style={{ marginTop: 40 }}
          />
        ) : (
          <LoginButton onPress={handleSignIn} />
        )}
      </View>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    width: '100%',
  },
  inputWrapper: {
    paddingHorizontal: 20,
    marginTop: 20,
  },
  labelGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    marginBottom: 8,
  },
});

export default LoginInput;
