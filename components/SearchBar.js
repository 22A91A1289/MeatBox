import React from 'react';
import {
  View,
  TextInput,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { Colors } from '../constants/Colors';
import ResponsiveUtils from '../utils/ResponsiveUtils';

const SearchBar = ({ 
  searchText, 
  setSearchText, 
  placeholder = "Search for products...",
  containerStyle,
  onSearch,
  showClearButton = true 
}) => {
  const handleClearText = () => {
    setSearchText('');
  };

  const handleSearch = (text) => {
    setSearchText(text);
    if (onSearch) {
      onSearch(text);
    }
  };

  return (
    <View style={[styles.searchContainer, containerStyle]}>
      <View style={styles.searchBar}>
        <Ionicons name="search-outline" size={20} color={Colors.textSecondary} />
        <TextInput
          style={styles.searchInput}
          placeholder={placeholder}
          placeholderTextColor={Colors.textSecondary}
          value={searchText}
          onChangeText={handleSearch}
          returnKeyType="search"
        />
        {showClearButton && searchText.length > 0 && (
          <TouchableOpacity onPress={handleClearText} activeOpacity={0.7}>
            <Ionicons name="close-circle" size={20} color={Colors.textSecondary} />
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  searchContainer: {
    paddingHorizontal: ResponsiveUtils.getResponsivePadding(),
    paddingBottom: ResponsiveUtils.getResponsiveSpacing(12, 14, 16, 18),
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F8F9FA',
    borderRadius: ResponsiveUtils.getResponsiveSpacing(12, 14, 16, 18),
    paddingHorizontal: ResponsiveUtils.getResponsiveSpacing(14, 16, 18, 20),
    paddingVertical: ResponsiveUtils.getResponsiveSpacing(12, 14, 16, 18),
    borderWidth: 1,
    borderColor: '#E8E8E8',
    shadowColor: Colors.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  searchInput: {
    flex: 1,
    fontSize: ResponsiveUtils.getResponsiveFontSize(14, 15, 16, 17),
    color: Colors.text,
    marginLeft: ResponsiveUtils.getResponsiveSpacing(10, 12, 14, 16),
    padding: 0,
  },
});

export default SearchBar;
