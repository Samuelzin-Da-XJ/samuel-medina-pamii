// 
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, ScrollView, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function App() {
  return (
    <View style={styles.container}>
      {/* Header / Topo */}
      <View style={styles.header}>
        <View style={styles.profileUser}>
          <Ionicons name="person-outline" size={20} color="#fff" />
        </View>
        <View style={styles.headerIcons}>
          <Ionicons name="eye-outline" size={22} color="#fff" style={styles.iconSpacing} />
          <Ionicons name="help-circle-outline" size={22} color="#fff" style={styles.iconSpacing} />
          <Ionicons name="person-add-outline" size={22} color="#fff" />
        </View>
      </View>

      <ScrollView style={styles.content}>
        {/* Seção de Saldo da Conta */}
        <View style={styles.balanceSection}>
          <View style={styles.accountRow}>
            <Text style={styles.sectionTitle}>Conta</Text>
            <Ionicons name="chevron-forward-outline" size={20} color="#666" />
          </View>
          <Text style={styles.balance}>R$ 1.500,32</Text>
        </View>

        {/* Menu de Atalhos Rápidos (Scroll Horizontal) */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.menuScroll}>
          <TouchableOpacity style={styles.menuItem}>
            <View style={styles.menuButton}>
              <Ionicons name="send-outline" size={22} color="#000" />
            </View>
            <Text style={styles.menuText}>Área Pix</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.menuItem}>
            <View style={styles.menuButton}>
              <Ionicons name="barcode-outline" size={22} color="#000" />
            </View>
            <Text style={styles.menuText}>Pagar</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.menuItem}>
            <View style={styles.menuButton}>
              <Ionicons name="cash-outline" size={22} color="#000" />
            </View>
            <Text style={styles.menuText}>Pegar emprestado</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.menuItem}>
            <View style={styles.menuButton}>
              <Ionicons name="phone-portrait-outline" size={22} color="#000" />
            </View>
            <Text style={styles.menuText}>Recarga de celular</Text>
          </TouchableOpacity>
        </ScrollView>

        {/* Cartão de Crédito Fictício */}
        <View style={styles.creditCardSection}>
          <Ionicons name="card-outline" size={24} color="#000" />
          <Text style={styles.creditCardTitle}>Cartão de crédito</Text>
          <Text style={styles.invoiceTitle}>Fatura atual</Text>
          <Text style={styles.invoiceValue}>R$ 420,50</Text>
          <Text style={styles.limitText}>Limite disponível de R$ 3.000,00</Text>
        </View>
      </ScrollView>

      <StatusBar style="light" backgroundColor="#820ad1" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  header: {
    backgroundColor: '#820ad1',
    paddingTop: 50,
    paddingHorizontal: 20,
    paddingBottom: 25,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  profileUser: {
    width: 45,
    height: 45,
    borderRadius: 22.5,
    backgroundColor: '#9933f0',
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerIcons: {
    flexDirection: 'row',
  },
  iconSpacing: {
    marginRight: 22,
  },
  content: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  balanceSection: {
    padding: 24,
    backgroundColor: '#fff',
  },
  accountRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#000',
  },
  balance: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#000',
    marginTop: 12,
  },
  menuScroll: {
    paddingVertical: 18,
    paddingLeft: 24,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#e5e5e5',
  },
  menuItem: {
    alignItems: 'center',
    marginRight: 18,
    width: 75,
  },
  menuButton: {
    width: 70,
    height: 70,
    borderRadius: 35,
    backgroundColor: '#f0f1f5',
    justifyContent: 'center',
    alignItems: 'center',
  },
  menuText: {
    marginTop: 10,
    fontSize: 12,
    fontWeight: '600',
    color: '#000',
    textAlign: 'center',
  },
  creditCardSection: {
    marginTop: 8,
    padding: 24,
    backgroundColor: '#fff',
  },
  creditCardTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#000',
    marginTop: 10,
  },
  invoiceTitle: {
    fontSize: 14,
    color: '#666',
    marginTop: 14,
  },
  invoiceValue: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#00 black', 
    marginTop: 4,
  },
  limitText: {
    fontSize: 13,
    color: '#666',
    marginTop: 4,
  },
});

