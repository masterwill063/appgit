import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, Image, Pressable } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
      <Image source={require('./assets/SENAI_logo_2024.png')} />

      <View style={styles.actions}>
        <Text style={styles.text}>App Senai</Text>

        <Pressable style={styles.button}>
          <Text style={styles.buttonText}>Home</Text>
        </Pressable>

        <Pressable style={styles.button}>
          <Text style={styles.buttonText}>Informações</Text>
        </Pressable>

        <Pressable style={styles.button}>
          <Text style={styles.buttonText}>Contatos</Text>
        </Pressable>

        <Pressable style={styles.button}>
          <Text style={styles.buttonText}>Calendário</Text>
        </Pressable>
      </View>

      <View style={styles.footer}>
        <Text style={styles.footerText}>
          Projeto de estudo Alunos DS-SENAI.
        </Text>

        <Text style={styles.footerText}>
          Desenvolvido por Marcos.
        </Text>
      </View>

      <StatusBar style="light" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#06123C',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 50
  },
  text: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 18
  },
  actions: {
    paddingVertical: 24,
    paddingHorizontal: 24,
    backgroundColor: '#0a5571',
    width: '80%',
    borderRadius: 32,
    borderWidth: 2,
    borderColor: '#0078a0',
    gap: 20,
    alignItems: 'center'
  },
  button: {
    backgroundColor: '#5467f3',
    borderRadius: 32,
    padding: 15,
    alignItems: 'center',
    width: '60%'
  },
  buttonText: {
    textAlign: 'center',
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold'
  },
  footer: {
    gap: 20,
    width: '80%',
  },
  footerText: {
    textAlign: 'center',
    color: '#98a8a8',
    fontSize: 12.5
  }
});