import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  ScrollView,
  SafeAreaView,
  KeyboardTypeOptions,
} from 'react-native';


type User = {
  fullName: string;
  email: string;
  password: string;
  dob: string;
  phone: string;
};

type InputFieldProps = {
  label: string;
  placeholder: string;
  value: string;
  onChangeText: (text: string) => void;
  secureTextEntry?: boolean;
  keyboardType?: KeyboardTypeOptions;
};

type AppButtonProps = {
  title: string;
  onPress: () => void;
  outlined?: boolean;
};

/* ---------- Reusable Components ---------- */

const InputField = ({
  label,
  placeholder,
  value,
  onChangeText,
  secureTextEntry = false,
  keyboardType = 'default',
}: InputFieldProps) => {
  const [hidden, setHidden] = useState(secureTextEntry);

  return (
    <View style={styles.inputWrapper}>
      <Text style={styles.label}>{label}</Text>
      <View style={styles.inputBox}>
        <TextInput
          style={styles.input}
          placeholder={placeholder}
          placeholderTextColor="#9CA3AF"
          value={value}
          onChangeText={onChangeText}
          secureTextEntry={hidden}
          keyboardType={keyboardType}
          autoCapitalize="none"
        />
        {secureTextEntry && (
          <TouchableOpacity onPress={() => setHidden(!hidden)}>
            <Text style={styles.eye}>{hidden ? 'Show' : 'Hide'}</Text>
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
};

const AppButton = ({ title, onPress, outlined = false }: AppButtonProps) => (
  <TouchableOpacity
    style={[styles.button, outlined && styles.buttonOutlined]}
    onPress={onPress}
  >
    <Text style={[styles.buttonText, outlined && styles.buttonTextOutlined]}>
      {title}
    </Text>
  </TouchableOpacity>
);


type SignUpProps = {
  onRegister: (user: User) => void;
  goToLogin: () => void;
};

const SignUpScreen = ({ onRegister, goToLogin }: SignUpProps) => {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [dob, setDob] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');

  const handleRegister = () => {
    if (!fullName || !email || !password) {
      Alert.alert('Please fill Full Name, Email and Password');
      return;
    }
    onRegister({ fullName, email, password, dob, phone });
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.back}>←</Text>
      <Text style={styles.title}>Sign up</Text>
      <Text style={styles.subtitle}>Create an account to continue</Text>

      <InputField label="Full Name" placeholder="Lois Becket" value={fullName} onChangeText={setFullName} />
      <InputField label="Email" placeholder="Loisbecket@gmail.com" value={email} onChangeText={setEmail} keyboardType="email-address" />
      <InputField label="Birth of date" placeholder="18/03/2024" value={dob} onChangeText={setDob} />
      <InputField label="Phone Number" placeholder="(454) 726-0592" value={phone} onChangeText={setPhone} keyboardType="phone-pad" />
      <InputField label="Set Password" placeholder="*******" value={password} onChangeText={setPassword} secureTextEntry />

      <AppButton title="Register" onPress={handleRegister} />

      <View style={styles.footer}>
        <Text style={styles.footerText}>Already have an account? </Text>
        <TouchableOpacity onPress={goToLogin}>
          <Text style={styles.link}>Login</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

type LoginProps = {
  users: User[];
  goToSignUp: () => void;
};

const LoginScreen = ({ users, goToSignUp }: LoginProps) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = () => {
    const found = users.find(
      (u) => u.email === email.trim() && u.password === password
    );
    Alert.alert(found ? 'User login successfully' : 'User not found');
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.logo}>Logoipsum</Text>
      <Text style={styles.title}>Sign in to your{'\n'}Account</Text>
      <Text style={styles.subtitle}>Enter your email and password to log in</Text>

      <InputField label="Email" placeholder="Loisbecket@gmail.com" value={email} onChangeText={setEmail} keyboardType="email-address" />
      <InputField label="Password" placeholder="*******" value={password} onChangeText={setPassword} secureTextEntry />

      <TouchableOpacity style={styles.forgotWrapper}>
        <Text style={styles.link}>Forgot Password ?</Text>
      </TouchableOpacity>

      <AppButton title="Log In" onPress={handleLogin} />

      <Text style={styles.or}>Or</Text>

      <AppButton title="G  Continue with Google" outlined onPress={() => {}} />
      <AppButton title="f  Continue with Facebook" outlined onPress={() => {}} />

      <View style={styles.footer}>
        <Text style={styles.footerText}>Don't have an account? </Text>
        <TouchableOpacity onPress={goToSignUp}>
          <Text style={styles.link}>Sign Up</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

export default function App() {
  const [screen, setScreen] = useState<'signup' | 'login'>('signup');
  const [users, setUsers] = useState<User[]>([]);

  const handleRegister = (user: User) => {
    setUsers([...users, user]);
    Alert.alert('Registered successfully');
    setScreen('login');
  };

  return (
    <SafeAreaView style={styles.safe}>
      {screen === 'signup' ? (
        <SignUpScreen onRegister={handleRegister} goToLogin={() => setScreen('login')} />
      ) : (
        <LoginScreen users={users} goToSignUp={() => setScreen('signup')} />
      )}
    </SafeAreaView>
  );
}


const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#fff' },
  container: { padding: 24, paddingTop: 40 },
  back: { fontSize: 22, marginBottom: 20 },
  logo: { fontSize: 14, fontWeight: '700', color: '#2563EB', marginBottom: 20 },
  title: { fontSize: 26, fontWeight: '700', color: '#111827', marginBottom: 6 },
  subtitle: { fontSize: 12, color: '#6B7280', marginBottom: 20 },
  inputWrapper: { marginBottom: 14 },
  label: { fontSize: 11, color: '#6B7280', marginBottom: 4 },
  inputBox: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 8,
    paddingHorizontal: 12,
    backgroundColor: '#fff',
  },
  input: { flex: 1, height: 44, fontSize: 13, color: '#111827' },
  eye: { fontSize: 11, color: '#6B7280' },
  button: {
    backgroundColor: '#2563EB',
    height: 46,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 10,
  },
  buttonOutlined: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  buttonText: { color: '#fff', fontSize: 14, fontWeight: '600' },
  buttonTextOutlined: { color: '#111827' },
  forgotWrapper: { alignSelf: 'flex-end', marginBottom: 6 },
  or: { textAlign: 'center', color: '#9CA3AF', marginVertical: 14, fontSize: 12 },
  footer: { flexDirection: 'row', justifyContent: 'center', marginTop: 30 },
  footerText: { fontSize: 12, color: '#6B7280' },
  link: { fontSize: 12, color: '#2563EB', fontWeight: '600' },
});