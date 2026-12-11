import { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
} from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import api, { mensagensDeErro } from '../api';

export default function Tarefas() {
  const router = useRouter();
  const [tarefas, setTarefas] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState('');

  useEffect(() => {
    async function carregarTarefas() {
      try {
        const resposta = await api.get('/tarefas');
        setTarefas(resposta.data);
      } catch (e) {
        setErro(mensagensDeErro(e).join('\n'));
      } finally {
        setCarregando(false);
      }
    }

    carregarTarefas();
  }, []);

  return (
    <SafeAreaView style={styles.tela} edges={['bottom']}>
      <ScrollView contentContainerStyle={styles.conteudo}>
        {carregando && (
          <ActivityIndicator size="large" color="#1B5E9A" />
        )}

        {erro !== '' && <Text style={styles.erro}>{erro}</Text>}

        {!carregando && erro === '' && (
          <Text style={styles.resumo}>
            Você tem {tarefas.length} tarefa(s).
          </Text>
        )}

        {tarefas.map((tarefa) => (
          <Pressable
            key={tarefa.id}
            onPress={() => router.push(`/tarefa/${tarefa.id}`)}
            accessibilityRole="button"
            style={({ pressed }) => [
              styles.item,
              pressed && styles.itemPressionado,
            ]}
          >
            <Text style={styles.textoItem} numberOfLines={1}>
              {tarefa.texto ?? tarefa.titulo}
            </Text>
            <Text style={styles.seta}>›</Text>
          </Pressable>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  tela: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  conteudo: {
    padding: 16,
    gap: 8,
  },
  resumo: {
    color: '#64748B',
    fontSize: 15,
    marginBottom: 8,
  },
  erro: {
    color: '#B91C1C',
  },
  item: {
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderColor: '#E2E8F0',
    borderRadius: 10,
    borderWidth: 1,
    flexDirection: 'row',
    padding: 16,
  },
  itemPressionado: {
    backgroundColor: '#EFF6FF',
  },
  textoItem: {
    color: '#1E293B',
    flex: 1,
    fontSize: 16,
  },
  seta: {
    color: '#94A3B8',
    fontSize: 22,
    marginLeft: 8,
  },
});
