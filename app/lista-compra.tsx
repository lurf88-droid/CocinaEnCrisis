import React, { useState, useEffect } from 'react';
import { 
  ScrollView, 
  StyleSheet, 
  TouchableOpacity, 
  View 
} from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';

import { Screen } from '@/components/ui/Screen';
import { AppText } from '@/components/ui/AppText';
import { AppCard } from '@/components/ui/AppCard';

import { useIngredientes } from '@/context/IngredientesContext';
import { KitchenColors } from '@/constants/theme';

export default function ListaCompraScreen() {
  const [mensaje, setMensaje] = useState('');
  
  const {
    listaCompra,
    quitarCompra,
    vaciarCompra,
    marcarComprado,
  } = useIngredientes();

  // 🛡️ Efecto seguro para limpiar el mensaje (Evita Memory Leaks)
  useEffect(() => {
    if (mensaje === '') return;

    const timer = setTimeout(() => {
      setMensaje('');
    }, 3000);

    return () => clearTimeout(timer);
  }, [mensaje]);

  const handleMarcarComprado = (ingrediente: string) => {
    marcarComprado(ingrediente);
    setMensaje(`✅ ${ingrediente} agregado a tu despensa`);
  };

  return (
    <Screen>
      <ScrollView contentContainerStyle={styles.container}>
        
        <View style={styles.header}>
          <MaterialCommunityIcons name="cart-outline" size={32} color="#F2B35B" />
          <View style={styles.headerText}>
            <AppText style={styles.title}>Compra inteligente</AppText>
            <AppText style={styles.subtitle}>Ingredientes recomendados por el Chef</AppText>
          </View>
        </View>

        {mensaje !== '' && (
          <View style={styles.messageBox}>
            <AppText style={styles.messageText}>{mensaje}</AppText>
          </View>
        )}

        {listaCompra.length === 0 ? (
          <View style={styles.emptyState}>
            <MaterialCommunityIcons name="basket-outline" size={40} color="#8E735F" />
            <AppText style={styles.emptyTitle}>No tienes ingredientes pendientes.</AppText>
            <AppText style={styles.emptyText}>
              Cuando Chef Luna detecte faltantes, aparecerán aquí.
            </AppText>
          </View>
        ) : (
          listaCompra.map((ingrediente) => (
            <AppCard key={ingrediente} style={styles.card}>
              <View style={styles.cardHeader}>
                <MaterialCommunityIcons name="basket" size={20} color="#D7A86E" />
                <AppText style={styles.ingrediente}>{ingrediente}</AppText>
              </View>

              <View style={styles.actions}>
                <TouchableOpacity
                  onPress={() => quitarCompra(ingrediente)}
                  style={styles.buttonEliminar}
                >
                  <MaterialCommunityIcons name="close" size={18} color="#FF9A6A" />
                  <AppText style={styles.buttonTextEliminar}>Quitar</AppText>
                </TouchableOpacity>

                <TouchableOpacity
                  onPress={() => handleMarcarComprado(ingrediente)}
                  style={styles.buttonComprado}
                >
                  <MaterialCommunityIcons name="check" size={18} color="#1D1410" />
                  <AppText style={styles.buttonTextComprado}>Ya la compré</AppText>
                </TouchableOpacity>
              </View>
            </AppCard>
          ))
        )}

        {listaCompra.length > 0 && (
          <TouchableOpacity onPress={vaciarCompra} style={styles.clear}>
            <MaterialCommunityIcons name="trash-can-outline" size={20} color="#A98D76" />
            <AppText style={styles.clearText}>Vaciar lista</AppText>
          </TouchableOpacity>
        )}

        <View style={{ height: 120 }} />
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 24,
    paddingTop: 40,
    paddingBottom: 120,
    backgroundColor: KitchenColors.background,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 24,
    gap: 12,
  },
  headerText: {
    flex: 1,
  },
  title: {
    fontSize: 28,
    fontWeight: '900',
    color: '#FFF3DD',
  },
  subtitle: {
    fontSize: 14,
    color: '#A98A72',
    marginTop: 4,
  },
  messageBox: {
    backgroundColor: '#1D291E',
    borderColor: '#4F6F51',
    borderWidth: 1,
    padding: 14,
    borderRadius: 16,
    marginBottom: 20,
  },
  messageText: {
    color: '#A9C991',
    fontWeight: '900',
    textAlign: 'center',
  },
  card: {
    marginBottom: 12,
    backgroundColor: '#251A14',
    borderColor: '#493126',
    borderWidth: 1,
    padding: 16,
    borderRadius: 16,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 16,
  },
  ingrediente: {
    fontSize: 18,
    fontWeight: '900',
    color: '#FFF3DD',
    textTransform: 'capitalize',
  },
  actions: {
    flexDirection: 'row',
    gap: 10,
  },
  buttonEliminar: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#2B1A15',
    borderWidth: 1,
    borderColor: '#5D3327',
    padding: 12,
    borderRadius: 12,
    gap: 6,
  },
  buttonTextEliminar: {
    color: '#FF9A6A',
    fontWeight: '900',
    fontSize: 13,
  },
  buttonComprado: {
    flex: 2,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#8FB276',
    padding: 12,
    borderRadius: 12,
    gap: 6,
  },
  buttonTextComprado: {
    color: '#1D1410',
    fontWeight: '900',
    fontSize: 13,
  },
  emptyState: {
    alignItems: 'center',
    padding: 30,
    backgroundColor: '#211510',
    borderRadius: 24,
    borderWidth: 1,
    borderColor: '#3A281F',
  },
  emptyTitle: {
    color: '#FFF3DD',
    fontSize: 16,
    fontWeight: '900',
    marginTop: 12,
  },
  emptyText: {
    color: '#A98A72',
    fontSize: 13,
    textAlign: 'center',
    marginTop: 8,
  },
  clear: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    marginTop: 24,
    padding: 16,
    borderRadius: 16,
    backgroundColor: '#251A14',
    borderWidth: 1,
    borderColor: '#493126',
  },
  clearText: {
    color: '#A98D76',
    fontWeight: '900',
    fontSize: 14,
  },
});