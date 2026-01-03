// screens/VolunteerBlogScreen.tsx
import React, { useMemo, useState } from 'react'
import {
  View,
  Text,
  TouchableOpacity,
  SafeAreaView,
  FlatList,
  Image,
  StatusBar,
} from 'react-native'
import { useRouter } from 'expo-router'
import HeaderSetting from '@/components/HeaderSetting'

import { blogPosts, Post } from '@/data/blog'
import AppBackground from '@/components/common/AppBackground'

export default function VolunteerBlogScreen() {
  const router = useRouter()
  const [selectedTag, setSelectedTag] = useState<string | null>(null)

  const allTags = useMemo(() => {
    const set = new Set<string>()
    blogPosts.forEach((p) => p.tags.forEach((t) => set.add(t)))
    return ['Tất cả', ...Array.from(set)]
  }, [])

  const filtered = useMemo(() => {
    return blogPosts.filter((p) => {
      if (!selectedTag || selectedTag === 'Tất cả') return true
      return p.tags.includes(selectedTag)
    })
  }, [selectedTag])

  return (
    <AppBackground>
      <SafeAreaView className="flex-1" style={{ paddingTop: StatusBar.currentHeight }}>
        <HeaderSetting title="Nhật ký xanh" />

        {/* HERO */}
        <View className="mx-5 mt-4 rounded-3xl bg-emerald-600 px-6 py-6">
          <Text className="text-white text-2xl font-extrabold mb-1">🌱 Câu chuyện môi trường</Text>
          <Text className="text-white/90 text-sm">
            Học từ hành động thật – nuôi dưỡng lối sống xanh
          </Text>
        </View>

        {/* TAG FILTER */}
        <View className="mt-4">
          <FlatList
            data={allTags}
            horizontal
            showsHorizontalScrollIndicator={false}
            keyExtractor={(item) => item}
            contentContainerStyle={{ paddingHorizontal: 20 }}
            renderItem={({ item }) => {
              const active = selectedTag === item || (!selectedTag && item === 'Tất cả')
              return (
                <TouchableOpacity
                  onPress={() => setSelectedTag(item === 'Tất cả' ? null : item)}
                  className={`px-4 py-2 mr-3 rounded-full ${
                    active ? 'bg-emerald-600' : 'bg-emerald-100'
                  }`}
                >
                  <Text
                    className={`text-sm font-semibold ${active ? 'text-white' : 'text-emerald-700'}`}
                  >
                    {item}
                  </Text>
                </TouchableOpacity>
              )
            }}
          />
        </View>

        {/* BLOG LIST */}
        <FlatList
          className="mt-4"
          contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: 32 }}
          data={filtered}
          keyExtractor={(item) => item.id}
          showsVerticalScrollIndicator={false}
          renderItem={({ item }) => (
            <TouchableOpacity
              activeOpacity={0.9}
              onPress={() =>
                router.push({
                  pathname: '/blog-detail',
                  params: { id: item.id },
                })
              }
              className="mb-4 bg-white rounded-2xl overflow-hidden shadow-sm"
            >
              {item.coverStatic && (
                <Image source={item.coverStatic} className="h-36 w-full" resizeMode="cover" />
              )}

              <View className="p-4">
                <Text className="text-lg font-bold text-gray-900 mb-1">{item.title}</Text>
                <Text className="text-gray-600 text-sm mb-3" numberOfLines={2}>
                  {item.excerpt}
                </Text>

                <View className="flex-row items-center justify-between">
                  <Text className="text-xs text-emerald-700 font-medium">
                    {item.tags[0] ?? 'GreenHub'}
                  </Text>
                  {item.readMins && (
                    <Text className="text-xs text-gray-400">⏱ {item.readMins} phút</Text>
                  )}
                </View>
              </View>
            </TouchableOpacity>
          )}
          ListEmptyComponent={
            <Text className="text-center text-gray-500 mt-10">Chưa có câu chuyện phù hợp 🌿</Text>
          }
        />
      </SafeAreaView>
    </AppBackground>
  )
}
