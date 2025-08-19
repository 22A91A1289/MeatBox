import React from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
  Platform,
  Dimensions,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import ResponsiveUtils from '../utils/ResponsiveUtils';

const { width, height } = Dimensions.get('window');

const ResponsiveContainer = ({
  children,
  style,
  scrollView = false,
  showsVerticalScrollIndicator = false,
  showsHorizontalScrollIndicator = false,
  contentContainerStyle,
  backgroundColor = '#fff',
  ...props
}) => {
  const insets = useSafeAreaInsets();

  const containerStyle = [
    styles.container,
    {
      backgroundColor,
      paddingTop: insets.top,
      paddingBottom: insets.bottom,
      paddingLeft: insets.left,
      paddingRight: insets.right,
    },
    style,
  ];

  const scrollContentStyle = [
    styles.scrollContent,
    {
      paddingBottom: ResponsiveUtils.getContentBottomPadding(insets),
    },
    contentContainerStyle,
  ];

  if (scrollView) {
    return (
      <View style={[styles.scrollContainer, { backgroundColor }]}>
        <ScrollView
          style={[styles.scrollView, { paddingTop: insets.top }]}
          contentContainerStyle={scrollContentStyle}
          showsVerticalScrollIndicator={showsVerticalScrollIndicator}
          showsHorizontalScrollIndicator={showsHorizontalScrollIndicator}
          bounces={true}
          alwaysBounceVertical={false}
          overScrollMode="never"
          {...props}
        >
          {children}
        </ScrollView>
      </View>
    );
  }

  return (
    <View style={containerStyle} {...props}>
      {children}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContainer: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
  },
});

export default ResponsiveContainer; 