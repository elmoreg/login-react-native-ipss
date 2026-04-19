import { router } from "expo-router";
import { useState } from "react";
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";

export default function LoginScreen() {

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState("");

    const handlePasswordChange  = (text: string) => {
        setPassword(text);
    };

    const handleEmailChange = (text: string) => {
        setEmail(text);
    };

    const handleLogin = () => {
        if (password !== '1234' || email !== 'emg@nyn.cl') {
            setError("Credenciales Inválidas!");
            return;
        }
        setError("");


        router.push({
            pathname: '/(tabs)',
            params : {email}            
        });
    }

    return (
        <View style={styles.container}>
            <Text style={styles.tittle}>Login Screen</Text>
            <TextInput
                style={styles.input}
                placeholder="Email"
                autoCapitalize = "none"
                keyboardType="email-address"
                value={email}
                onChangeText={handleEmailChange}
            />
            <TextInput
                style={styles.input}
                placeholder="Password"
                secureTextEntry
                value={password}
                onChangeText={handlePasswordChange}
                
            />

            <TouchableOpacity
                style={styles.button}
                onPress={handleLogin}
            >
                <Text style={styles.buttonText}>Login</Text>
            </TouchableOpacity>

            {error ? <Text style={styles.error}>{error}</Text>:null}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    tittle :  {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#000',
        marginBottom: 24,
    },
    input : {
        width: '80%',
        height: 48,
        borderColor: '#ccc',
        borderWidth: 1,
        borderRadius: 8,
        padding: 12,
        marginBottom: 16,
    },
    button: {
        backgroundColor: '#007bff',
        width: '80%',
        height: 48,
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 8,
        marginTop: 8,
    },
    buttonText: {
        color: '#fff',
        fontSize: 16,
        fontWeight: 'bold',
    },
    error: {
        color: 'red',
        marginTop: 16,
    },
});