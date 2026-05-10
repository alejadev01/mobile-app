import React, { useState } from 'react';

import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

import { useNavigation } from '@react-navigation/native';

function HomeScreen() {

  const navigation = useNavigation();

  const [showBalance, setShowBalance] = useState(true);

  // LOGOUT
  const handleLogout = () => {
    navigation.navigate('LoginScreen' as never);
  };

  return (

    <ScrollView
      style={styles.container}
      showsVerticalScrollIndicator={false}
      contentContainerStyle={{
        paddingBottom: 120,
      }}
    >

      <View style={styles.content}>

        {/* HEADER */}
        <View style={styles.header}>

          <View style={styles.profileContainer}>

            <View style={styles.avatar}>
              <Text style={styles.avatarText}>MG</Text>
            </View>

            <View>

              <Text style={styles.greeting}>
                Good Morning
              </Text>

              <Text style={styles.userName}>
                María Garcia
              </Text>

            </View>

          </View>

          <TouchableOpacity style={styles.notificationButton}>
            <Text style={styles.notificationIcon}>🔔</Text>
          </TouchableOpacity>

        </View>

        {/* BANK CARD */}
        <View style={styles.card}>

          <View style={styles.cardTop}>

            <View>

              <Text style={styles.bankTitle}>
                NovaBank Platinum
              </Text>

              <Text style={styles.cardNumber}>
                •••• •••• •••• 1234
              </Text>

            </View>

            <Text style={styles.mastercard}>
              💳
            </Text>

          </View>

          <Text style={styles.balanceLabel}>
            Total Balance
          </Text>

          <Text style={styles.balance}>
            {showBalance
              ? '$ 25,680.50'
              : '••••••••'}
          </Text>

          <View style={styles.bottomRow}>

            <View>

              <Text style={styles.smallLabel}>
                Exp Date
              </Text>

              <Text style={styles.smallValue}>
                12/29
              </Text>

            </View>

            <View>

              <Text style={styles.smallLabel}>
                CVV
              </Text>

              <Text style={styles.smallValue}>
                ***
              </Text>

            </View>

          </View>

        </View>

        {/* ACTION BUTTONS */}
        <View style={styles.actionsContainer}>

          <TouchableOpacity
            style={styles.actionButton}
            onPress={() =>
              setShowBalance(!showBalance)
            }
          >

            <Text style={styles.actionIcon}>
              👁
            </Text>

            <Text style={styles.actionText}>
              {showBalance
                ? 'Hide'
                : 'Show'}
            </Text>

          </TouchableOpacity>

          <TouchableOpacity style={styles.actionButton}>

            <Text style={styles.actionIcon}>
              💸
            </Text>

            <Text style={styles.actionText}>
              Transfer
            </Text>

          </TouchableOpacity>

          <TouchableOpacity style={styles.actionButton}>

            <Text style={styles.actionIcon}>
              📥
            </Text>

            <Text style={styles.actionText}>
              Deposit
            </Text>

          </TouchableOpacity>

          <TouchableOpacity
            style={styles.actionButton}
            onPress={handleLogout}
          >

            <Text style={styles.actionIcon}>
              🚪
            </Text>

            <Text style={styles.actionText}>
              Logout
            </Text>

          </TouchableOpacity>

        </View>

        {/* SECTION */}
        <View style={styles.sectionHeader}>

          <Text style={styles.sectionTitle}>
            Recent Transactions
          </Text>

          <Text style={styles.seeAll}>
            See All
          </Text>

        </View>

        {/* TRANSACTION 1 */}
        <View style={styles.transactionCard}>

          <View style={styles.transactionLeft}>

            <View style={styles.transactionIcon}>
              <Text>🛒</Text>
            </View>

            <View>

              <Text style={styles.transactionTitle}>
                Supermarket
              </Text>

              <Text style={styles.transactionDate}>
                Today • 2:30 PM
              </Text>

            </View>

          </View>

          <Text style={styles.expense}>
            - $120.00
          </Text>

        </View>

        {/* TRANSACTION 2 */}
        <View style={styles.transactionCard}>

          <View style={styles.transactionLeft}>

            <View style={styles.transactionIcon}>
              <Text>🎬</Text>
            </View>

            <View>

              <Text style={styles.transactionTitle}>
                Netflix
              </Text>

              <Text style={styles.transactionDate}>
                Yesterday • 8:15 PM
              </Text>

            </View>

          </View>

          <Text style={styles.expense}>
            - $15.99
          </Text>

        </View>

        {/* TRANSACTION 3 */}
        <View style={styles.transactionCard}>

          <View style={styles.transactionLeft}>

            <View style={styles.transactionIcon}>
              <Text>💼</Text>
            </View>

            <View>

              <Text style={styles.transactionTitle}>
                Salary
              </Text>

              <Text style={styles.transactionDate}>
                April 30 • 9:00 AM
              </Text>

            </View>

          </View>

          <Text style={styles.income}>
            + $2,500.00
          </Text>

        </View>

      </View>

    </ScrollView>
  );
}

export default HomeScreen;

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#F4F7FB',
  },

  content: {
    paddingHorizontal: 20,
    paddingTop: 60,
  },

  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 30,
  },

  profileContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  avatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#0F172A',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },

  avatarText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 22,
  },

  greeting: {
    color: '#64748B',
    fontSize: 14,
  },

  userName: {
    color: '#0F172A',
    fontSize: 22,
    fontWeight: 'bold',
    marginTop: 3,
  },

  notificationButton: {
    backgroundColor: '#fff',
    padding: 12,
    borderRadius: 15,
  },

  notificationIcon: {
    fontSize: 20,
  },

  card: {
    backgroundColor: '#0F172A',
    borderRadius: 30,
    padding: 25,
    marginBottom: 25,
  },

  cardTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 35,
  },

  bankTitle: {
    color: '#fff',
    fontSize: 22,
    fontWeight: 'bold',
  },

  mastercard: {
    fontSize: 30,
  },

  cardNumber: {
    color: '#CBD5E1',
    marginTop: 8,
    letterSpacing: 2,
  },

  balanceLabel: {
    color: '#94A3B8',
    fontSize: 15,
  },

  balance: {
    color: '#fff',
    fontSize: 40,
    fontWeight: 'bold',
    marginTop: 10,
  },

  bottomRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 30,
  },

  smallLabel: {
    color: '#94A3B8',
    fontSize: 13,
  },

  smallValue: {
    color: '#fff',
    marginTop: 5,
    fontWeight: 'bold',
  },

  actionsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 35,
  },

  actionButton: {
    backgroundColor: '#fff',
    width: 75,
    height: 75,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },

  actionIcon: {
    fontSize: 24,
  },

  actionText: {
    marginTop: 6,
    fontSize: 12,
    fontWeight: '600',
    color: '#0F172A',
  },

  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
    alignItems: 'center',
  },

  sectionTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#0F172A',
  },

  seeAll: {
    color: '#2563EB',
    fontWeight: '600',
  },

  transactionCard: {
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 18,
    marginBottom: 15,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  transactionLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  transactionIcon: {
    width: 50,
    height: 50,
    borderRadius: 15,
    backgroundColor: '#EEF2FF',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 14,
  },

  transactionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#0F172A',
  },

  transactionDate: {
    color: '#64748B',
    marginTop: 4,
  },

  expense: {
    color: '#DC2626',
    fontWeight: 'bold',
    fontSize: 16,
  },

  income: {
    color: '#16A34A',
    fontWeight: 'bold',
    fontSize: 16,
  },

});

