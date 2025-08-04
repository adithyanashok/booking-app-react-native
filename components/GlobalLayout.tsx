// src/components/GlobalLayout.tsx
import AppColor from '@/constants/Colors';
import React from 'react';
import { StatusBar, StyleSheet, View } from 'react-native';

const GlobalLayout = ({ children }: { children: React.ReactNode }) => {
    return (
        <View style={styles.container}>
            <StatusBar barStyle="light-content" backgroundColor={AppColor.dark} />
            {children}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: AppColor.dark,
    },
});

export default GlobalLayout;
