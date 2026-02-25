import { StyleSheet } from 'react-native';
import { heightScreen, widthScreen } from '../utils/screen';

export const ButtonStyle = StyleSheet.create({
  loginBtn: {
    height: heightScreen / 20,
    width: widthScreen - 100,
    padding: 5,
    borderWidth: 1,
    borderColor: 'white',
    borderRadius: 30,
    margin: 15,
    color: 'white',
    fontWeight: 'bold',
    justifyContent: 'center',
    backgroundColor: 'white',
  },
  loginBtnText: {
    textAlign: 'center',
    fontSize: 17,
    color: 'black',
    fontWeight: 'bold',
  },
});
