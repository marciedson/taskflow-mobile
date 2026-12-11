import { Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAuth } from '../contextos/AuthContext';

export default function Perfil() {
  const { usuario, logout } = useAuth();

  return (
    <SafeAreaView style={styles.tela} edges={['bottom']}>
      <View style={styles.conteudo}>
        <Text style={styles.rotulo}>Nome</Text>
        <Text style={styles.valor}>{usuario?.nome}</Text>

        <Text style={styles.rotulo}>E-mail</Text>
        <Text style={styles.valor}>{usuario?.email}</Text>

        <Pressable
          onPress={logout}
          accessibilityRole="button"
          style={({ pressed }) => [
            styles.botao,
            pressed && styles.botaoPressionado,
          ]}
        >
          <Text style={styles.textoBotao}>Sair</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  tela: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  conteudo: {
    flex: 1,
    padding: 24,
  },
  rotulo: {
    color: '#64748B',
    fontSize: 13,
    fontWeight: 'bold',
    marginTop: 16,
  },
  valor: {
    color: '#1E293B',
    fontSize: 18,
  },
  botao: {
    alignItems: 'center',
    backgroundColor: '#B91C1C',
    borderRadius: 10,
    marginTop: 40,
    paddingVertical: 14,
  },
  botaoPressionado: {
    backgroundColor: '#7F1D1D',
  },
  textoBotao: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
