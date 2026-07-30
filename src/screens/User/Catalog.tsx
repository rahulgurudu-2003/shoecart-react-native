import React, { useState, useMemo, useRef, useEffect } from 'react';
import { View, StyleSheet, FlatList, TextInput, ScrollView, TouchableOpacity, Dimensions, StatusBar, Alert } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Image } from 'expo-image';
import { Text, IconButton, Badge } from 'react-native-paper';
import { useAppSelector } from '../../hooks/useAppSelector';
import { colors, useTheme } from '../../theme/colors';
import { spacing, normalize } from '../../theme/spacing';
import { presets } from '../../theme/typography';
import ShoeCard from '../../components/ShoeCard';
import EmptyState from '../../components/EmptyState';
import { useCartTotals } from '../../hooks/useCartTotals';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { UserStackParamList, UserTabParamList } from '../../navigators/Types';
import { CompositeScreenProps } from '@react-navigation/native';
import { BottomTabScreenProps } from '@react-navigation/bottom-tabs';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const BANNER_WIDTH = SCREEN_WIDTH - spacing.md * 2;

const PROMOS = [
  {
    id: '1',
    title: 'Step into Comfort',
    sub: 'Find the best shoes for you',
    btnText: 'Shop Now',
    image: 'https://images.unsplash.com/photo-1608231387042-66d1773070a5?q=80&w=600&auto=format&fit=crop',
    backgroundColor: '#7C3AED',
    shoeId: 'SHOE-015',
  },
  {
    id: '2',
    title: 'Air Max Horizon',
    sub: 'Floats gracefully on your feet',
    btnText: 'Shop Now',
    image: 'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?auto=format&fit=crop&q=80&w=600',
    backgroundColor: '#0F172A',
    shoeId: 'SHOE-001',
  },
  {
    id: '3',
    title: 'Classic Red Airs',
    sub: 'Vibrant looks, timeless style',
    btnText: 'Shop Now',
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&q=80&w=600',
    backgroundColor: '#991B1B',
    shoeId: 'SHOE-005',
  },
  {
    id: '4',
    title: 'Premium Runners',
    sub: 'Experience high performance',
    btnText: 'Shop Now',
    image: 'https://images.unsplash.com/photo-1586251167922-c5b949a021d9?q=80&w=600&auto=format&fit=crop',
    backgroundColor: '#0D9488',
    shoeId: 'SHOE-017',
  },
];

type Props = CompositeScreenProps<
  BottomTabScreenProps<UserTabParamList, 'CatalogTab'>,
  NativeStackScreenProps<UserStackParamList>
>;

export const Catalog: React.FC<Props> = ({ navigation }) => {
  const { colors, isDarkMode } = useTheme();
  const insets = useSafeAreaInsets();
  const shoes = useAppSelector(state => state.shoes.items);
  const { totalItemsCount } = useCartTotals();

  const categories = useMemo(() => {
    return ['All', ...Array.from(new Set(shoes.map(shoe => shoe.brand)))];
  }, [shoes]);

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const flatListRef = useRef<FlatList>(null);
  const [currentBannerIndex, setCurrentBannerIndex] = useState(0);

  useEffect(() => {
    if (PROMOS.length === 0) return;
    const timer = setInterval(() => {
      const nextIndex = (currentBannerIndex + 1) % PROMOS.length;
      setCurrentBannerIndex(nextIndex);
      flatListRef.current?.scrollToIndex({
        index: nextIndex,
        animated: true,
      });
    }, 4000);

    return () => clearInterval(timer);
  }, [currentBannerIndex]);

  const handleScroll = (event: any) => {
    const slideSize = event.nativeEvent.layoutMeasurement.width;
    if (slideSize <= 0) return;
    const index = Math.round(event.nativeEvent.contentOffset.x / slideSize);
    if (index !== currentBannerIndex) {
      setCurrentBannerIndex(index);
    }
  };

  const getItemLayout = (_data: any, index: number) => ({
    length: BANNER_WIDTH,
    offset: BANNER_WIDTH * index,
    index,
  });


  const filteredShoes = shoes.filter(shoe => {
    const matchesSearch =
      shoe.brand.toLowerCase().includes(searchQuery.toLowerCase()) ||
      shoe.model.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesCategory =
      selectedCategory === 'All' ||
      shoe.brand.toLowerCase() === selectedCategory.toLowerCase();

    return matchesSearch && matchesCategory;
  });

  const handleCardPress = (shoeId: string) => {
    navigation.navigate('ShoeDetails', { shoeId });
  };

  const handleCartPress = () => {
    navigation.navigate('CartTab');
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} backgroundColor={colors.surface} />

      <View style={[styles.header, { backgroundColor: colors.surface, borderBottomColor: colors.borderLight, paddingTop: insets.top + 12 }]}>
        <View>
          <Text style={[styles.headerSub, { color: colors.textSecondary }]}>Find your fits</Text>
          <Text style={[styles.headerTitle, { color: colors.textPrimary }]}>Discover Shoes</Text>
        </View>
        <TouchableOpacity activeOpacity={0.8} onPress={handleCartPress} style={[styles.cartIconWrapper, { backgroundColor: isDarkMode ? '#334155' : '#F1F5F9' }]}>
          <IconButton icon="shopping-outline" size={24} iconColor={colors.textPrimary} style={styles.cartIcon} />
          {totalItemsCount > 0 ? (
            <Badge style={styles.cartBadge} size={18}>
              {totalItemsCount}
            </Badge>
          ) : null}
        </TouchableOpacity>
      </View>


      <FlatList
        data={filteredShoes}
        keyExtractor={item => item.id}
        numColumns={2}
        contentContainerStyle={styles.listContent}
        columnWrapperStyle={styles.rowWrapper}
        ListHeaderComponent={
          <>

            <View style={[styles.searchContainer, { backgroundColor: colors.surface, borderColor: colors.border }]}>
              <IconButton icon="magnify" size={20} iconColor={colors.textSecondary} style={styles.searchIcon} />
              <TextInput
                style={[styles.searchInput, { color: colors.textPrimary }]}
                placeholder="Search brand, model..."
                value={searchQuery}
                onChangeText={setSearchQuery}
                placeholderTextColor={colors.textMuted}
              />
              {searchQuery ? (
                <IconButton
                  icon="close"
                  size={16}
                  iconColor={colors.textSecondary}
                  style={styles.clearIcon}
                  onPress={() => setSearchQuery('')}
                />
              ) : null}
            </View>


            <View style={styles.carouselWrapper}>
              <FlatList
                ref={flatListRef}
                data={PROMOS}
                keyExtractor={item => item.id}
                horizontal
                pagingEnabled
                showsHorizontalScrollIndicator={false}
                onScroll={handleScroll}
                scrollEventThrottle={16}
                getItemLayout={getItemLayout}
                renderItem={({ item }) => (
                  <View style={[styles.bannerContainer, { backgroundColor: item.backgroundColor, width: BANNER_WIDTH }]}>
                    <View style={styles.bannerContent}>
                      <Text style={styles.bannerTitle}>{item.title}</Text>
                      <Text style={styles.bannerSub}>{item.sub}</Text>
                      <TouchableOpacity
                        activeOpacity={0.9}
                        style={styles.bannerBtn}
                        onPress={() => {
                          const matchedShoe = shoes.find(s => s.id === item.shoeId);
                          if (matchedShoe) {
                            navigation.navigate('ShoeDetails', { shoeId: item.shoeId });
                          } else if (shoes.length > 0) {
                            // Fallback if specific shoe was removed
                            navigation.navigate('ShoeDetails', { shoeId: shoes[0].id });
                          } else {
                            Alert.alert('Info', 'No products available right now.');
                          }
                        }}
                      >
                        <Text style={[styles.bannerBtnText, { color: item.backgroundColor }]}>{item.btnText}</Text>
                      </TouchableOpacity>
                    </View>
                    <Image
                      source={{ uri: item.image }}
                      style={styles.bannerImage}
                      contentFit="cover"
                      transition={200}
                    />
                  </View>
                )}
              />

              <View style={styles.dotsContainer}>
                {PROMOS.map((_, index) => {
                  const isActive = currentBannerIndex === index;
                  return (
                    <View
                      key={index}
                      style={[
                        styles.dot,
                        isActive && styles.dotActive,
                      ]}
                    />
                  );
                })}
              </View>
            </View>


            <Text style={[styles.categoriesTitle, { color: colors.textPrimary }]}>Categories</Text>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.categoriesScroll}
            >
              {categories.map(category => {
                const isActive = selectedCategory === category;
                return (
                  <TouchableOpacity
                    key={category}
                    activeOpacity={0.85}
                    onPress={() => setSelectedCategory(category)}
                    style={[
                      styles.categoryTab,
                      { backgroundColor: colors.surface, borderColor: colors.border },
                      isActive && { backgroundColor: colors.primary, borderColor: colors.primary },
                    ]}
                  >
                    <Text
                      style={[
                        styles.categoryText,
                        { color: colors.textSecondary },
                        isActive && { color: '#FFFFFF' },
                      ]}
                    >
                      {category}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </ScrollView>
          </>
        }
        renderItem={({ item }) => (
          <ShoeCard shoe={item} variant="grid" onPress={() => handleCardPress(item.id)} />
        )}
        ListEmptyComponent={
          <EmptyState
            title="No shoes found"
            description="Try altering your search text or selecting a different brand category."
            icon="magnify-close"
          />
        }
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.md,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: colors.borderLight,
  },
  headerSub: {
    ...presets.caption,
    color: colors.textSecondary,
    fontWeight: '500',
  },
  headerTitle: {
    ...presets.h2,
    fontWeight: 'bold',
    color: colors.textPrimary,
  },
  cartIconWrapper: {
    position: 'relative',
    marginRight: 6,
    marginTop: 6,
  },
  cartIcon: {
    margin: 0,
    backgroundColor: 'transparent',
  },
  cartBadge: {
    position: 'absolute',
    top: -2,
    right: -2,
    backgroundColor: colors.primary,
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
  listContent: {
    padding: spacing.md,
    paddingBottom: spacing.xxl,
  },
  rowWrapper: {
    justifyContent: 'space-between',
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: normalize(12),
    height: normalize(48),
    borderWidth: 1,
    borderColor: colors.border,
    marginBottom: spacing.md,
    paddingHorizontal: spacing.xs,
  },
  searchIcon: {
    margin: 0,
  },
  searchInput: {
    flex: 1,
    ...presets.body2,
    color: colors.textPrimary,
    height: '100%',
  },
  clearIcon: {
    margin: 0,
  },
  carouselWrapper: {
    position: 'relative',
    marginBottom: spacing.lg,
  },
  bannerContainer: {
    height: normalize(150),
    borderRadius: normalize(16),
    flexDirection: 'row',
    overflow: 'hidden',
  },
  bannerContent: {
    flex: 0.5,
    paddingLeft: spacing.lg,
    paddingRight: spacing.sm,
    justifyContent: 'center',
  },
  bannerSub: {
    fontSize: normalize(13),
    color: 'rgba(255, 255, 255, 0.85)',
    marginBottom: normalize(14),
  },
  bannerTitle: {
    fontSize: normalize(20),
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 4,
  },
  bannerBtn: {
    backgroundColor: '#FFFFFF',
    borderRadius: normalize(20),
    paddingVertical: normalize(8),
    paddingHorizontal: normalize(20),
    alignSelf: 'flex-start',
  },
  bannerBtnText: {
    fontSize: normalize(12),
    fontWeight: '700',
  },
  bannerImage: {
    flex: 0.5,
    height: '100%',
    opacity: 0.9,
  },
  dotsContainer: {
    flexDirection: 'row',
    position: 'absolute',
    bottom: 8,
    alignSelf: 'center',
    gap: 6,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: 'rgba(255, 255, 255, 0.4)',
  },
  dotActive: {
    width: 14,
    backgroundColor: '#FFFFFF',
  },
  categoriesTitle: {
    ...presets.body1,
    fontWeight: 'bold',
    color: colors.textPrimary,
    marginBottom: spacing.xs,
  },
  categoriesScroll: {
    paddingBottom: spacing.md,
    gap: spacing.sm,
  },
  categoryTab: {
    paddingHorizontal: spacing.md,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: colors.border,
  },
  categoryTabActive: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  categoryText: {
    ...presets.caption,
    color: colors.textSecondary,
    fontWeight: 'bold',
  },
  categoryTextActive: {
    color: '#FFFFFF',
  },
});

export default Catalog;
