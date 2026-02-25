import { heightScreen } from './../utils/screen';
import { StyleSheet } from 'react-native';
import { widthScreen } from '../utils/screen';

export const InputStyle = StyleSheet.create({
  input: {
    height: heightScreen / 20,
    width: widthScreen - 100,
    padding: 5,
    borderWidth: 1,
    borderColor: 'white',
    borderRadius: 30,
    margin: 15,
    color: '#2c2929',
    fontWeight: 'bold',
    backgroundColor: '#e8e4e4',
    paddingHorizontal: 12,
  },
  inputText: {
    color: 'white',
    fontSize: 20,
    fontWeight: '700',
  },
});
