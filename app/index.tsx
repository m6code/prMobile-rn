import {router, Stack} from "expo-router";
import {Text, TextInput, View, StyleSheet, KeyboardAvoidingView, Platform, Pressable, Alert} from "react-native";
import {useEffect, useRef, useState} from "react";
import { isLoggedIn, logout, saveToStorage} from "@/lib/FileStorage";
import apiRequest from "@/lib/api";

export default function Index() {

  // Redirect to Maintenance Request page if logged in
  const [checked, setChecked] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('')

  const emailInputRef = useRef<TextInput>(null);
  const passInputRef = useRef<TextInput>(null);

  useEffect(() => {
      isLoggedIn().then(loggedIn => {
        if (loggedIn) {
          router.replace("/(tabs)/maintenance");
        }
        setChecked(true);
      });
    }, []);

  if (!checked) {
    return <View><Text>Loading...</Text></View>;
  }


  const handleSubmit = async  () => {
    await  logout();
    if(!email) {
      alert('Please provide email login detail');
      return;
    }
    if(!password) {
      alert('Please enter a password');
      return;
    }
    if(emailInputRef.current) emailInputRef.current.blur();
    if(passInputRef.current) passInputRef.current.blur();

    const authURL = `/api/v1/auth/oauth/token`;
    const requestOptions = {
      method: 'POST',
      body: JSON.stringify({
        grant_type: 'password',
        email: email,
        password: password,
      }),
    }

    try {
      const response = await apiRequest(authURL, requestOptions);

      // --- LOGGING THE RESPONSE STATUS ---
      console.log("<< RESPONSE STATUS:", response.status, response.statusText);

      let data;

      if(response.status === 200) {
        data = await response.json();
        await saveToStorage('accessToken', data.access_token);
        await saveToStorage('refreshToken', data.refresh_token);
        await saveToStorage('firstName', data.user.data.attributes.first_name);
        await saveToStorage('last_name', data.user.data.attributes.last_name);
        await saveToStorage('workspace', data.user.data.attributes.workspace_info[0].workspace);
        await saveToStorage('isLoggedIn', 'true');

        Alert.alert('Success', 'Logged in successful', [
          {
            text: 'Continue',
            onPress: () => {
              router.replace("/(tabs)/maintenance");
            }
          },
        ]);
      }

      console.log("<< RESPONSE BODY:", JSON.stringify(data, null, 2));

    } catch (error) {
      alert('Something went wrong.');
      console.error(error);
    }
  }

  return (

    <>
    <Stack.Screen
      options={{
        title: "Home",
      }}
    />

    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={{ flex: 1, justifyContent: 'center', padding: 20 }}
    >
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
        <TextInput
          placeholder={"Email"}
          value={email}
          onChangeText={setEmail}
          ref={emailInputRef}
          autoCapitalize="none"
          autoComplete="email"
          keyboardType={"email-address"}
          style={styles.input}
        />
      <TextInput
        placeholder="Password"
        value={password}
        onChangeText={setPassword}
        ref={passInputRef}
        autoCapitalize="none"
        secureTextEntry
        style={styles.input}
      />
      <View
        style={{
          width: '100%',
          justifyContent: 'flex-end',
          alignItems: 'flex-end',
          display: 'flex',
        }}
      >
        <Text style={{

        }}>
          Forgot Password?
        </Text>
      </View>
      <Pressable style={styles.button} onPress={handleSubmit}>
        <Text style={styles.buttonText}>Login</Text>
      </Pressable>

      </View>

      </KeyboardAvoidingView>
    </>
  );
}


const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  input: {
    borderWidth: 1,
    borderColor: 'gray',
    padding: 10,
    width: '100%',
    height: 48,
    borderRadius: 10,
    marginBottom: 10,
    margin: 20,
  },
  button: {
    padding: 10,
    backgroundColor: '#000000',
    borderRadius: 10,
    width: '100%',
    margin: 20,
    height: 48,
    display: "flex",
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonText: {
    color: 'white',
    textAlign: 'center',
  },
});
