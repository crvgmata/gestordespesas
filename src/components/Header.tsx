import { View, Text, StyleSheet } from 'react-native';
import { cores } from '../theme/theme';

type HeaderProps = {
  titulo: string;
  subtitulo?: string;
};

export default function Header({ titulo, subtitulo }: HeaderProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>{titulo}</Text>
      {subtitulo ? <Text style={styles.subtitulo}>{subtitulo}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: 4,
  },
  titulo: {
    fontSize: 26,
    fontWeight: 'bold',
    color: cores.texto,
  },
  subtitulo: {
    fontSize: 15,
    color: cores.secundario,
  },
});
