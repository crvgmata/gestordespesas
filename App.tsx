import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import type { RootStackParamList } from './src/navigation/types';
import HomeScreen from './src/features/home/HomeScreen';
import PerfilScreen from './src/features/perfil/PerfilScreen';
import DespesasScreen from './src/features/despesas/DespesasScreen';
import DetalheDespesaScreen from './src/features/despesas/DetalheDespesaScreen';

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Home">
        <Stack.Screen
          name="Home"
          component={HomeScreen}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="Perfil"
          component={PerfilScreen}
          options={{ title: 'Configuração Inicial' }}
        />
        <Stack.Screen
          name="Despesas"
          component={DespesasScreen}
          options={{ title: 'Despesas' }}
        />
        <Stack.Screen
          name="Detalhe"
          component={DetalheDespesaScreen}
          options={{ title: 'Detalhe da Despesa' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
