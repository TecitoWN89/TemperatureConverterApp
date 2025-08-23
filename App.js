import React from "react";
import { SafeAreaView, StyleSheet } from 'react-native';
import { AppBar } from "@react-native-material/core";
import GameForm from './app/PPTForm';

export default function App() {
  return (
    <SafeAreaView spacing={5} style={styles.container}>
      <AppBar title="Piedra, Papel o Tijeras" />
      <GameForm/>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1
  },
});
