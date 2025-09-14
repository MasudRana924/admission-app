import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  TextInput,
  FlatList,
} from 'react-native';

const InstitutionsScreen = ({ navigation }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFilter, setSelectedFilter] = useState('all');

  const institutions = [
    {
      id: 1,
      name: 'Harvard University',
      location: 'Cambridge, MA',
      type: 'Private',
      rating: 4.9,
      programs: ['Computer Science', 'Business', 'Medicine'],
      deadline: '2024-01-15',
      tuition: '$54,269',
      image: '🏛️',
    },
    {
      id: 2,
      name: 'MIT',
      location: 'Cambridge, MA',
      type: 'Private',
      rating: 4.8,
      programs: ['Engineering', 'Computer Science', 'Physics'],
      deadline: '2024-01-01',
      tuition: '$57,986',
      image: '🔬',
    },
    {
      id: 3,
      name: 'Stanford University',
      location: 'Stanford, CA',
      type: 'Private',
      rating: 4.7,
      programs: ['Business', 'Computer Science', 'Engineering'],
      deadline: '2024-01-02',
      tuition: '$61,731',
      image: '🌲',
    },
    {
      id: 4,
      name: 'UC Berkeley',
      location: 'Berkeley, CA',
      type: 'Public',
      rating: 4.6,
      programs: ['Computer Science', 'Business', 'Liberal Arts'],
      deadline: '2024-01-30',
      tuition: '$44,115',
      image: '🎓',
    },
    {
      id: 5,
      name: 'Yale University',
      location: 'New Haven, CT',
      type: 'Private',
      rating: 4.8,
      programs: ['Liberal Arts', 'Medicine', 'Law'],
      deadline: '2024-01-02',
      tuition: '$59,950',
      image: '📚',
    },
  ];

  const filters = [
    { id: 'all', label: 'All' },
    { id: 'private', label: 'Private' },
    { id: 'public', label: 'Public' },
  ];

  const filteredInstitutions = institutions.filter(institution => {
    const matchesSearch = institution.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         institution.location.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFilter = selectedFilter === 'all' || institution.type.toLowerCase() === selectedFilter;
    return matchesSearch && matchesFilter;
  });

  const renderInstitution = ({ item }) => (
    <TouchableOpacity style={styles.institutionCard}>
      <View style={styles.institutionHeader}>
        <Text style={styles.institutionImage}>{item.image}</Text>
        <View style={styles.institutionInfo}>
          <Text style={styles.institutionName}>{item.name}</Text>
          <Text style={styles.institutionLocation}>{item.location}</Text>
          <View style={styles.institutionMeta}>
            <Text style={styles.institutionType}>{item.type}</Text>
            <Text style={styles.institutionRating}>⭐ {item.rating}</Text>
          </View>
        </View>
      </View>
      
      <View style={styles.programsContainer}>
        <Text style={styles.programsTitle}>Popular Programs:</Text>
        <Text style={styles.programsText}>{item.programs.join(', ')}</Text>
      </View>
      
      <View style={styles.institutionFooter}>
        <View style={styles.footerItem}>
          <Text style={styles.footerLabel}>Deadline</Text>
          <Text style={styles.footerValue}>{item.deadline}</Text>
        </View>
        <View style={styles.footerItem}>
          <Text style={styles.footerLabel}>Tuition</Text>
          <Text style={styles.footerValue}>{item.tuition}</Text>
        </View>
        <TouchableOpacity style={styles.applyButton}>
          <Text style={styles.applyButtonText}>Apply</Text>
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );

  const renderFilter = (filter) => (
    <TouchableOpacity
      key={filter.id}
      style={[
        styles.filterButton,
        selectedFilter === filter.id && styles.filterButtonActive,
      ]}
      onPress={() => setSelectedFilter(filter.id)}
    >
      <Text
        style={[
          styles.filterButtonText,
          selectedFilter === filter.id && styles.filterButtonTextActive,
        ]}
      >
        {filter.label}
      </Text>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Universities</Text>
        <Text style={styles.headerSubtitle}>Discover your perfect institution</Text>
      </View>

      <View style={styles.searchContainer}>
        <TextInput
          style={styles.searchInput}
          placeholder="Search universities or locations..."
          value={searchQuery}
          onChangeText={setSearchQuery}
          placeholderTextColor="#999"
        />
      </View>

      <View style={styles.filtersContainer}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {filters.map(renderFilter)}
        </ScrollView>
      </View>

      <View style={styles.resultsContainer}>
        <Text style={styles.resultsText}>
          {filteredInstitutions.length} universities found
        </Text>
      </View>

      <FlatList
        data={filteredInstitutions}
        renderItem={renderInstitution}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={styles.listContainer}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  header: {
    backgroundColor: '#007AFF',
    paddingHorizontal: 24,
    paddingVertical: 24,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 4,
  },
  headerSubtitle: {
    fontSize: 16,
    color: '#e6f3ff',
  },
  searchContainer: {
    paddingHorizontal: 24,
    paddingVertical: 16,
  },
  searchInput: {
    backgroundColor: '#fff',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontSize: 16,
    color: '#1a1a1a',
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  filtersContainer: {
    paddingHorizontal: 24,
    paddingBottom: 16,
  },
  filterButton: {
    backgroundColor: '#fff',
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 8,
    marginRight: 12,
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  filterButtonActive: {
    backgroundColor: '#007AFF',
    borderColor: '#007AFF',
  },
  filterButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#666',
  },
  filterButtonTextActive: {
    color: '#fff',
  },
  resultsContainer: {
    paddingHorizontal: 24,
    paddingBottom: 8,
  },
  resultsText: {
    fontSize: 14,
    color: '#666',
  },
  listContainer: {
    paddingHorizontal: 24,
    paddingBottom: 20,
  },
  institutionCard: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  institutionHeader: {
    flexDirection: 'row',
    marginBottom: 16,
  },
  institutionImage: {
    fontSize: 40,
    marginRight: 16,
  },
  institutionInfo: {
    flex: 1,
  },
  institutionName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1a1a1a',
    marginBottom: 4,
  },
  institutionLocation: {
    fontSize: 14,
    color: '#666',
    marginBottom: 8,
  },
  institutionMeta: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  institutionType: {
    fontSize: 12,
    color: '#007AFF',
    backgroundColor: '#e6f3ff',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  institutionRating: {
    fontSize: 14,
    color: '#666',
  },
  programsContainer: {
    marginBottom: 16,
  },
  programsTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1a1a1a',
    marginBottom: 4,
  },
  programsText: {
    fontSize: 14,
    color: '#666',
    lineHeight: 20,
  },
  institutionFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  footerItem: {
    flex: 1,
  },
  footerLabel: {
    fontSize: 12,
    color: '#999',
    marginBottom: 2,
  },
  footerValue: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1a1a1a',
  },
  applyButton: {
    backgroundColor: '#007AFF',
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  applyButtonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
  },
});

export default InstitutionsScreen;

