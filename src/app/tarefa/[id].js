import { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import api, { mensagensDeErro } from '../../api';

export default function DetalheTarefa() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const [tarefa, setTarefa] = useState(null);
  const [erro, setErro] = useState('');

  useEffect(() => {
    async function carregarTarefa() {
      try {
        const resposta = await api.get(`/tarefas/${id}`);
        setTarefa(resposta.data);
      } catch (e) {
        setErro(mensagensDeErro(e).join('\n'));
      }
    }

    carregarTarefa();
  }, [id]);

  const projeto =
    tarefa?.projeto?.nome ?? tarefa?.projeto ?? tarefa?.projeto_nome;
  const usuario =
    tarefa?.usuario?.nome ?? tarefa?.usuario ?? tarefa?.usuario_nome;

  return (
    <SafeAreaView style={styles.tela} edges={['bottom']}>
      <View style={styles.conteudo}>
        {tarefa === null && erro === '' && (
          <ActivityIndicator size="large" color="#1B5E9A" />
        )}

        {erro !== '' && <Text style={styles.erro}>{erro}</Text>}

        {tarefa !== null && (
          <View style={styles.card}>
            <Text style={styles.titulo}>
              {tarefa.texto ?? tarefa.titulo}
            </Text>

            <Text style={styles.rotulo}>Prioridade</Text>
            <Text style={{ color: tarefa.prioridade_cor ?? '#64748B' }}>
              ● {tarefa.prioridade ?? 'Não informada'}
            </Text>

            <Text style={styles.rotulo}>Projeto</Text>
            <Text style={styles.valor}>{projeto ?? 'Não informado'}</Text>

            <Text style={styles.rotulo}>Responsável</Text>
            <Text style={styles.valor}>{usuario ?? 'Não informado'}</Text>

            <Text style={styles.rotulo}>Situação</Text>
            <Text style={styles.valor}>
              {tarefa.concluida_em ? 'Concluída' : 'Pendente'}
            </Text>
          </View>
        )}

        <Pressable
          onPress={() => router.back()}
          accessibilityRole="button"
          style={styles.botaoVoltar}
        >
          <Text style={styles.textoVoltar}>Voltar para a lista</Text>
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
    padding: 16,
  },
  erro: {
    color: '#B91C1C',
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderColor: '#E2E8F0',
    borderRadius: 10,
    borderWidth: 1,
    padding: 16,
  },
  titulo: {
    color: '#1E293B',
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  rotulo: {
    color: '#64748B',
    fontSize: 13,
    fontWeight: 'bold',
    marginTop: 12,
  },
  valor: {
    color: '#1E293B',
    fontSize: 16,
  },
  botaoVoltar: {
    alignSelf: 'center',
    marginTop: 16,
    padding: 12,
  },
  textoVoltar: {
    color: '#1B5E9A',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
