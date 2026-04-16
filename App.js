import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import MyNavegations from './app/MyNavegations'
import { DownloadProvider } from './app/DownloadContext'

export default function App() {
  return (
    <DownloadProvider>
      <View style={{ flex: 1 }}>
        <MyNavegations/>
      </View>
    </DownloadProvider>
  )
}

const styles = StyleSheet.create({})