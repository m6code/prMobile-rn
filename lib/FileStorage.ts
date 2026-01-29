import * as SecureStore from 'expo-secure-store';


async function saveToStorage(key: string, value: string) {
  await SecureStore.setItemAsync(key, value);
}

async function getValueFromStorage(key: string) {
  let result = await SecureStore.getItemAsync(key);
  if (result) {
    return result;
  } else {
    console.log('No values stored under that key.');
  }
}


export {
  saveToStorage,
  getValueFromStorage,
}
