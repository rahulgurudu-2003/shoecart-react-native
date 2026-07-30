import React, { useState } from 'react';
import {
  View,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  TextInput as RNTextInput,
  StatusBar,
  Platform,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Text, FAB } from 'react-native-paper';
import { useAppSelector } from '../../hooks/useAppSelector';
import { colors } from '../../theme/colors';
import { spacing } from '../../theme/spacing';
import ShoeCard from '../../components/ShoeCard';
import EmptyState from '../../components/EmptyState';
import { Feather } from '@expo/vector-icons';
import { CompositeNavigationProp } from '@react-navigation/native';
import { BottomTabNavigationProp } from '@react-navigation/bottom-tabs';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { AdminTabParamList, AdminStackParamList } from '../../navigators/Types';

type AdminShoesNavigationProp = CompositeNavigationProp<
  BottomTabNavigationProp<AdminTabParamList, 'AdminShoesTab'>,
  NativeStackNavigationProp<AdminStackParamList>
>;

interface Props {
  navigation: AdminShoesNavigationProp;
}

export const AdminShoes: React.FC<Props> = ({ navigation }) => {
  const shoes = useAppSelector(state => state.shoes.items);
  const insets = useSafeAreaInsets();
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearchActive, setIsSearchActive] = useState(false);

  const [activePage, setActivePage] = useState(1);
  const ITEMS_PER_PAGE = 4;

  const filteredShoes = shoes.filter(
    shoe =>
      shoe.model.toLowerCase().includes(searchQuery.toLowerCase()) ||
      shoe.brand.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const totalPages = Math.ceil(filteredShoes.length / ITEMS_PER_PAGE) || 1;
  const displayPage = Math.min(activePage, totalPages);
  const paginatedShoes = filteredShoes.slice((displayPage - 1) * ITEMS_PER_PAGE, displayPage * ITEMS_PER_PAGE);


  React.useEffect(() => {
    setActivePage(1);
  }, [searchQuery]);

  const handleViewDetails = (shoeId: string) => {
    navigation.navigate('AdminShoeDetails', { shoeId });
  };

  const handleEditShoe = (shoeId: string) => {
    navigation.navigate('AddEditShoe', { shoeId });
  };

  const handleAddNewShoe = () => {
    navigation.navigate('AddEditShoe');
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={colors.primary} />


      <View style={[styles.header, { paddingTop: insets.top + 12 }]}>
        {isSearchActive ? (
          <View style={styles.searchHeaderWrapper}>
            <Feather name="search" size={20} color="#FFFFFF" style={{ marginRight: 8 }} />
            <RNTextInput
              style={styles.searchHeaderTextOption}
              placeholder="Search shoes..."
              placeholderTextColor="rgba(255, 255, 255, 0.7)"
              value={searchQuery}
              onChangeText={setSearchQuery}
              autoFocus
              autoCorrect={false}
              cursorColor="#FFFFFF"
              selectionColor="rgba(255, 255, 255, 0.4)"
            />
            <TouchableOpacity onPress={() => { setIsSearchActive(false); setSearchQuery(''); }} style={styles.headerIconBtn}>
              <Feather name="x" size={20} color="#FFFFFF" />
            </TouchableOpacity>
          </View>
        ) : (
          <View style={styles.headerRow}>
            <View style={styles.headerLeft}>
              <TouchableOpacity
                activeOpacity={0.7}
                style={styles.headerIconBtn}
                onPress={() => navigation.navigate('AdminDashboardTab')}
              >
                <Feather name="arrow-left" size={24} color="#FFFFFF" />
              </TouchableOpacity>
              <Text style={styles.headerTitle}>Shoes List</Text>
            </View>
            <View style={styles.headerRight}>
              <TouchableOpacity onPress={() => setIsSearchActive(true)} activeOpacity={0.7} style={styles.headerIconBtn}>
                <Feather name="search" size={22} color="#FFFFFF" />
              </TouchableOpacity>
              <TouchableOpacity onPress={handleAddNewShoe} activeOpacity={0.7} style={styles.headerIconBtn}>
                <Feather name="plus" size={24} color="#FFFFFF" />
              </TouchableOpacity>
            </View>
          </View>
        )}
      </View>


      <FlatList
        data={paginatedShoes}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        initialNumToRender={8}
        maxToRenderPerBatch={10}
        windowSize={5}
        removeClippedSubviews={Platform.OS === 'android'}
        renderItem={({ item }) => (
          <ShoeCard
            shoe={item}
            variant="list"
            onPress={() => handleViewDetails(item.id)}
            onEditPress={() => handleEditShoe(item.id)}
          />
        )}
        ListEmptyComponent={
          <EmptyState
            title={searchQuery ? "No matching shoes found" : "No shoes in inventory"}
            description={
              searchQuery
                ? "Try searching for a different keyword or brand."
                : "Add some shoes to populate your shop's inventory catalog."
            }
            icon={searchQuery ? "database-search" : "tag-off"}
            actionText={searchQuery ? undefined : "Add First Shoe"}
            onAction={searchQuery ? undefined : handleAddNewShoe}
          />
        }
        ListFooterComponent={
          filteredShoes.length > 0 ? (
            <View style={styles.paginationRow}>
              <TouchableOpacity
                disabled={displayPage === 1}
                onPress={() => setActivePage(prev => Math.max(1, prev - 1))}
                style={[styles.pageArrow, displayPage === 1 && { opacity: 0.4 }]}
              >
                <Feather name="chevron-left" size={18} color="#64748B" />
              </TouchableOpacity>
              {Array.from({ length: totalPages }, (_, i) => i + 1).map(pageNum => {
                const isCurrent = displayPage === pageNum;
                return (
                  <TouchableOpacity
                    key={pageNum}
                    onPress={() => setActivePage(pageNum)}
                    style={[styles.pageNumBtn, isCurrent && styles.pageNumBtnActive]}
                  >
                    <Text style={[styles.pageNumText, isCurrent && styles.pageNumTextActive]}>
                      {pageNum}
                    </Text>
                  </TouchableOpacity>
                );
              })}
              <TouchableOpacity
                disabled={displayPage === totalPages}
                onPress={() => setActivePage(prev => Math.min(totalPages, prev + 1))}
                style={[styles.pageArrow, displayPage === totalPages && { opacity: 0.4 }]}
              >
                <Feather name="chevron-right" size={18} color="#64748B" />
              </TouchableOpacity>
            </View>
          ) : null
        }
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  header: {
    backgroundColor: colors.primary,
    paddingHorizontal: 16,
    paddingBottom: 16,
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  headerIconBtn: {
    padding: 4,
    justifyContent: 'center',
    alignItems: 'center',
  },
  searchHeaderWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
    borderRadius: 8,
    paddingHorizontal: 10,
    height: 40,
  },
  searchHeaderTextOption: {
    flex: 1,
    color: '#FFFFFF',
    fontSize: 15,
    paddingVertical: 0,
  },
  listContent: {
    padding: 16,
    paddingBottom: 40,
  },
  paginationRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 20,
    marginBottom: 10,
    gap: 8,
  },
  pageArrow: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  pageNumBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  pageNumBtnActive: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  pageNumText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#64748B',
  },
  pageNumTextActive: {
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
});

export default AdminShoes;
