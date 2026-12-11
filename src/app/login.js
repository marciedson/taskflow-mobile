import { useRef, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import api, { mensagensDeErro } from '../api';
import { useAuth } from '../contextos/AuthContext';

export default function Login() {
  const { login } = useAuth();
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [mostrarSenha, setMostrarSenha] = useState(false);
  const [carregando, setCarregando] = useState(false);
  const [erro, setErro] = useState('');
  const senhaInput = useRef(null);

  async function entrar() {
    if (!email.trim() || !senha.trim()) {
      Alert.alert(
        'Campos obrigatórios',
        'Preencha seu e-mail e sua senha para continuar.',
      );
      return;
    }

    Keyboard.dismiss();
    setErro('');
    setCarregando(true);

    try {
      const resposta = await api.post('/auth/login', {
        email: email.trim(),
        senha,
      });
      const { token, usuario } = resposta.data;
      await login(usuario, token);
    } catch (e) {
      setErro(mensagensDeErro(e).join('\n'));
    } finally {
      setCarregando(false);
    }
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView
        style={styles.keyboardAvoidingView}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
        >
          <View style={styles.header}>
            <View
              style={styles.logoMark}
              accessible
              accessibilityLabel="Logo do TaskFlow"
            >
              <View style={styles.logoCheckShort} />
              <View style={styles.logoCheckLong} />
            </View>
            <Text style={styles.brand}>TaskFlow</Text>
            <Text style={styles.tagline}>Suas tarefas no bolso</Text>
          </View>

          <View style={styles.card}>
            <Text style={styles.title}>Entre na sua conta</Text>
            <Text style={styles.description}>
              Organize seu dia com mais facilidade.
            </Text>

            <View style={styles.field}>
              <Text style={styles.label}>E-mail</Text>
              <TextInput
                value={email}
                onChangeText={setEmail}
                style={styles.input}
                placeholder="seuemail@exemplo.com"
                placeholderTextColor="#8296A8"
                keyboardType="email-address"
                autoCapitalize="none"
                autoCorrect={false}
                autoComplete="email"
                returnKeyType="next"
                onSubmitEditing={() => senhaInput.current?.focus()}
                accessibilityLabel="E-mail"
                editable={!carregando}
              />
            </View>

            <View style={styles.field}>
              <Text style={styles.label}>Senha</Text>
              <View style={styles.passwordContainer}>
                <TextInput
                  ref={senhaInput}
                  value={senha}
                  onChangeText={setSenha}
                  style={styles.passwordInput}
                  placeholder="Digite sua senha"
                  placeholderTextColor="#8296A8"
                  secureTextEntry={!mostrarSenha}
                  autoCapitalize="none"
                  autoCorrect={false}
                  autoComplete="current-password"
                  returnKeyType="done"
                  onSubmitEditing={entrar}
                  accessibilityLabel="Senha"
                  editable={!carregando}
                />
                <Pressable
                  onPress={() => setMostrarSenha((visivel) => !visivel)}
                  style={({ pressed }) => [
                    styles.passwordToggle,
                    pressed && styles.passwordTogglePressed,
                  ]}
                  accessibilityRole="button"
                  accessibilityLabel={
                    mostrarSenha ? 'Ocultar senha' : 'Mostrar senha'
                  }
                >
                  <Text style={styles.passwordToggleText}>
                    {mostrarSenha ? 'Ocultar' : 'Mostrar'}
                  </Text>
                </Pressable>
              </View>
            </View>

            <Pressable
              onPress={entrar}
              disabled={carregando}
              style={({ pressed }) => [
                styles.loginButton,
                pressed && styles.loginButtonPressed,
                carregando && styles.loginButtonDisabled,
              ]}
              accessibilityRole="button"
            >
              {carregando ? (
                <ActivityIndicator color="#173B5E" />
              ) : (
                <Text style={styles.loginButtonText}>Entrar</Text>
              )}
            </Pressable>

            {erro !== '' && <Text style={styles.errorText}>{erro}</Text>}

            <Text style={styles.helperText}>
              Use o mesmo e-mail e senha cadastrados na API.
            </Text>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#FFF9E8',
  },
  keyboardAvoidingView: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'center',
    paddingHorizontal: 24,
    paddingVertical: 28,
  },
  header: {
    alignItems: 'center',
    marginBottom: 28,
  },
  logoMark: {
    width: 88,
    height: 88,
    alignItems: 'center',
    backgroundColor: '#174A7E',
    borderRadius: 26,
    justifyContent: 'center',
    marginBottom: 12,
    position: 'relative',
  },
  logoCheckShort: {
    position: 'absolute',
    width: 20,
    height: 6,
    top: 47,
    left: 22,
    backgroundColor: '#FFD447',
    borderRadius: 3,
    transform: [{ rotate: '45deg' }],
  },
  logoCheckLong: {
    position: 'absolute',
    width: 38,
    height: 6,
    top: 36,
    left: 36,
    backgroundColor: '#FFD447',
    borderRadius: 3,
    transform: [{ rotate: '-45deg' }],
  },
  brand: {
    color: '#174A7E',
    fontSize: 30,
    fontWeight: '700',
  },
  tagline: {
    color: '#5B7185',
    fontSize: 15,
    marginTop: 4,
  },
  card: {
    width: '100%',
    backgroundColor: '#FFFFFF',
    borderColor: '#F0E2B6',
    borderRadius: 16,
    borderWidth: 1,
    padding: 22,
  },
  title: {
    color: '#173B5E',
    fontSize: 22,
    fontWeight: '700',
  },
  description: {
    color: '#5B7185',
    fontSize: 14,
    lineHeight: 20,
    marginTop: 6,
    marginBottom: 24,
  },
  field: {
    marginBottom: 18,
  },
  label: {
    color: '#254B6C',
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 8,
  },
  input: {
    backgroundColor: '#FFFFFF',
    borderColor: '#B9CCDD',
    borderRadius: 10,
    borderWidth: 1,
    color: '#173B5E',
    fontSize: 16,
    minHeight: 52,
    paddingHorizontal: 14,
  },
  passwordContainer: {
    alignItems: 'center',
    borderColor: '#B9CCDD',
    borderRadius: 10,
    borderWidth: 1,
    flexDirection: 'row',
    minHeight: 52,
  },
  passwordInput: {
    color: '#173B5E',
    flex: 1,
    fontSize: 16,
    minHeight: 50,
    paddingLeft: 14,
    paddingRight: 8,
  },
  passwordToggle: {
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 50,
    paddingHorizontal: 14,
  },
  passwordTogglePressed: {
    opacity: 0.6,
  },
  passwordToggleText: {
    color: '#174A7E',
    fontSize: 14,
    fontWeight: '600',
  },
  loginButton: {
    alignItems: 'center',
    backgroundColor: '#FFD447',
    borderRadius: 10,
    justifyContent: 'center',
    minHeight: 52,
    marginTop: 4,
  },
  loginButtonPressed: {
    backgroundColor: '#F0C02E',
    transform: [{ scale: 0.99 }],
  },
  loginButtonDisabled: {
    opacity: 0.7,
  },
  loginButtonText: {
    color: '#173B5E',
    fontSize: 16,
    fontWeight: '700',
  },
  helperText: {
    color: '#5B7185',
    fontSize: 12,
    lineHeight: 18,
    marginTop: 16,
    textAlign: 'center',
  },
  errorText: {
    color: '#B91C1C',
    fontSize: 13,
    lineHeight: 18,
    marginTop: 16,
    textAlign: 'center',
  },
});
