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

async function clearValueFromStorage(key: string) {
  await SecureStore.deleteItemAsync(key);
}

async function isLoggedIn() {
  return await getValueFromStorage('isLoggedIn') === 'true';
}
async function logout() {
  await clearValueFromStorage('accessToken');
  await clearValueFromStorage('refreshToken');
  await clearValueFromStorage('firstName');
  await clearValueFromStorage('lastName');
  await clearValueFromStorage('workspace');
  await clearValueFromStorage('isLoggedIn')
}

export {
  saveToStorage,
  getValueFromStorage,
  clearValueFromStorage,
  logout,
  isLoggedIn,
}
