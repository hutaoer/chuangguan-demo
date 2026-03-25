---
name: mini-program-dev
description: Mini-program development skill for cross-platform mini applications using Taro, uni-app, or similar frameworks. Use when user mentions mini-programs, applet development, WeChat/Alipay/Byte mini-apps, cross-platform UI frameworks like Taro or uni-app, or asks about building mobile mini applications. Triggers for project setup, component development, API integration, state management, and debugging of mini programs.
---

# Mini-Program Development Skill

A comprehensive skill for developing cross-platform mini-programs using modern frameworks like Taro and uni-app.

## Project Initialization

### Taro Project Setup
```bash
# Create Taro project
taro create my-app
cd my-app
npm install

# Start development
npm run dev:weapp  # WeChat
npm run dev:h5     # H5
```

### uni-app Project Setup
```bash
# Create uni-app project
npm install -g @vue/cli
vue create -p dcloudio/uni-preset-vue my-project

# Start development
npm run dev:%PLATFORM%
```

## Project Structure

### Taro Standard Structure
```
src/
├── pages/          # Page components
│   └── index/
│       ├── index.tsx
│       └── index.config.ts
├── components/     # Reusable components
├── store/          # State management (Redux/Zustand)
├── services/       # API services
├── utils/          # Utility functions
└── app.tsx         # Entry component
```

### uni-app Standard Structure
```
src/
├── pages/          # Page components
├── components/     # Reusable components
├── static/         # Static assets
├── store/          # Pinia state management
├── services/       # API services
├── utils/          # Utility functions
└── App.vue         # Entry component
```

## Component Development

### Taro Component Example
```tsx
// src/components/MyComponent.tsx
import { Component } from '@tarojs/taro'
import { View, Text, Button } from '@tarojs/components'

interface Props {
  title: string
  onClick?: () => void
}

export default class MyComponent extends Component<Props> {
  static defaultProps = {
    title: 'Default Title'
  }

  handleClick = () => {
    this.props.onClick?.()
  }

  render() {
    return (
      <View className='my-component'>
        <Text>{this.props.title}</Text>
        <Button onClick={this.handleClick}>Click me</Button>
      </View>
    )
  }
}
```

### uni-app Component Example (Vue)
```vue
<template>
  <view class="my-component">
    <text>{{ title }}</text>
    <button @click="handleClick">Click me</button>
  </view>
</template>

<script setup>
import { ref } from 'vue'

const props = defineProps({
  title: {
    type: String,
    default: 'Default Title'
  }
})

const emit = defineEmits(['click'])

const handleClick = () => {
  emit('click')
}
</script>

<style scoped>
.my-component {
  padding: 20rpx;
}
</style>
```

## Cross-Platform API Integration

### Unified API Pattern
```typescript
// src/services/api.ts
import Taro from '@tarojs/taro'

// Conditional import based on platform
const request = (options) => {
  // Taro unified request
  return Taro.request({
    url: options.url,
    method: options.method,
    data: options.data,
    header: {
      'Content-Type': 'application/json',
      ...options.header
    }
  })
}

// Platform-specific code
export const getSystemInfo = () => {
  if (process.env.TARO_ENV === 'weapp') {
    return Taro.getSystemInfo()
  } else if (process.env.TARO_ENV === 'h5') {
    return Promise.resolve(navigator.userAgent)
  }
}
```

### Platform-Specific Implementation
```typescript
// Use conditional rendering
// Taro: process.env.TARO_ENV
// uni-app: #ifdef H5 / #ifndef H5

// Example in Taro:
const platformCode = process.env.TARO_ENV === 'weapp' ? 'wx' : 'h5'
```

## State Management

### Taro with Zustand
```typescript
// src/store/useStore.ts
import { create } from 'zustand'

interface AppState {
  count: number
  increment: () => void
}

export const useStore = create<AppState>((set) => ({
  count: 0,
  increment: () => set((state) => ({ count: state.count + 1 }))
}))
```

### uni-app with Pinia
```typescript
// src/store/index.ts
import { createPinia } from 'pinia'

export const pinia = createPinia()

// src/store/useStore.ts
import { defineStore } from 'pinia'

export const useAppStore = defineStore('app', {
  state: () => ({
    count: 0
  }),
  actions: {
    increment() {
      this.count++
    }
  }
})
```

## Navigation & Routing

### Taro Navigation
```typescript
// Programmatic navigation
Taro.navigateTo({ url: '/pages/detail/detail?id=1' })
Taro.switchTab({ url: '/pages/index/index' })
Taro.redirectTo({ url: '/pages/detail/detail' })

// Get params in page
const { id } = this.$router.params
```

### uni-app Navigation
```typescript
// Programmatic navigation
uni.navigateTo({ url: '/pages/detail/detail?id=1' })
uni.switchTab({ url: '/pages/index/index' })
uni.redirectTo({ url: '/pages/detail/detail' })

// Get params in page
onLoad((options) => {
  const { id } = options
})
```

## Debugging

### WeChat DevTools
- Use `console.log` and Taro's built-in logger
- Enable "Enable vConsole" in app.config for mobile debugging
- Network panel for API debugging

### Taro Debug Tips
```typescript
// Add debug logging
import { log } from '@tarojs/taro'

log.debug('Debug info:', data)
log.info('Info:', data)
log.warn('Warning:', data)
log.error('Error:', error)
```

### Common Issues
1. **CSS not working**: Check platform-specific styles (wxss/acss/css)
2. **API not available**: Use conditional imports and feature detection
3. **Build errors**: Clear cache with `npm run build:weapp -- --clean`
4. **H5 history mode**: Configure router base in app.config

## Build & Deploy

### Taro Build Commands
```bash
# WeChat Mini Program
npm run build:weapp

# Alipay Mini Program
npm run build:alipay

# H5
npm run build:h5
```

### uni-app Build Commands
```bash
# Development
npm run dev:%PLATFORM%

# Production
npm run build:%PLATFORM%
```

### Build Configuration
```javascript
// taro.config.js
config = {
  weapp: {
    module: { prebundle: { enable: true } },
    mini: { compile: { exclude: ['@tarojs/plugin-platform-weapp'] } }
  }
}
```
