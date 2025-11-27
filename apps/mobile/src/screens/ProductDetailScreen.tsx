import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';

export default function ProductDetailScreen() {
  return (
    <ScrollView style={styles.container}>
      <Text style={styles.text}>Product Details</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  text: {
    padding: 20,
    fontSize: 18,
  },
});
