import {
  View,
  Text,
  TouchableOpacity,
  FlatList,
  ActivityIndicator,
  ScrollView,
  ImageBackground,
} from 'react-native'
import { router } from 'expo-router'
import { useEffect, useState, useMemo } from 'react'
import { useIsFocused } from '@react-navigation/native'

import { images } from '@/constants'
import { ERouteTable } from '@/constants/route-table'
import { useHome } from '@/hooks/useHome'

import HeaderHome from '@/components/home/HeaderHome'
import ItemLessonHome, { IDataItemLessonHomeProps } from '@/components/ItemLessonHome'
import AppBackground from '@/components/common/AppBackground'

/* ================== PLACEHOLDER ================== */
function toEvenArrayWithPlaceholder(
  data: IDataItemLessonHomeProps[] = [],
): IDataItemLessonHomeProps[] {
  const cloned = [...data]

  if (cloned.length % 2 !== 0) {
    cloned.push({
      id: -1,
      title: '',
      description: '',
      thumb: '',
      rank: '',
      image: '',
      isCompleted: false,
      isLocked: true,
      category: { id: 0, title: '' },
      score: { score: 0, totalScore: 0 },
      isPlaceholder: true,
    })
  }

  return cloned
}

/* ================== SCREEN ================== */
export default function HomeScreen() {
  const [activeTab, setActiveTab] = useState<number | null>(null)
  const { categoriesQuery, learningItemsQuery } = useHome(activeTab ?? 0)
  const isFocused = useIsFocused()

  /* -------- Init active category -------- */
  useEffect(() => {
    if (isFocused && categoriesQuery.data?.length) {
      setActiveTab(categoriesQuery.data[0].id)
    }
  }, [isFocused, categoriesQuery.data])

  const currentCategory = categoriesQuery.data?.find((c) => c.id === activeTab)

  /* -------- Next lesson (CTA) -------- */
  const nextLesson = useMemo(() => {
    return learningItemsQuery.data?.find((item) => !item.isCompleted && !item.isLocked)
  }, [learningItemsQuery.data])

  return (
    <AppBackground>
      <View className="flex-1">
        {/* 1️⃣ HEADER / HERO */}
        <HeaderHome />

        <ScrollView showsVerticalScrollIndicator={false} className="flex-1 px-4">
          {/* 2️⃣ PROGRESS CARD */}
          {currentCategory && (
            <ImageBackground
              source={images.bgProgress}
              resizeMode="cover"
              className="mt-4 rounded-2xl overflow-hidden"
            >
              {/* overlay nhẹ để chữ nổi nhưng vẫn thấy background */}
              <View className="bg-white/70 p-4">
                {/* Header */}
                <View className="flex-row items-center justify-between">
                  <Text className="text-sm font-semibold text-green-800">
                    {currentCategory.title}
                  </Text>

                  <View className="px-3 py-1 rounded-full bg-green-100">
                    <Text className="text-xs font-semibold text-green-700">Tiến độ</Text>
                  </View>
                </View>

                {/* Progress number */}
                <View className="mt-3">
                  <Text className="text-2xl font-extrabold text-green-900">
                    {currentCategory.completedCourses}
                    <Text className="text-base font-semibold text-green-700">
                      /{currentCategory.totalCourses}
                    </Text>
                  </Text>
                </View>

                {/* Progress bar */}
                <View className="mt-3 h-3 w-full rounded-full bg-green-100 overflow-hidden">
                  <View
                    className="h-full rounded-full bg-green-600"
                    style={{
                      width: `${
                        (currentCategory.completedCourses / currentCategory.totalCourses) * 100
                      }%`,
                    }}
                  />
                </View>

                {/* Hint */}
                <Text className="mt-2 text-xs text-green-700">
                  Hoàn thành để mở bài tiếp theo 🌱
                </Text>
              </View>
            </ImageBackground>
          )}

          {/* 3️⃣ CONTINUE LEARNING */}
          {nextLesson && (
            <TouchableOpacity
              activeOpacity={0.9}
              className="mt-4 p-4 rounded-2xl bg-green-600"
              onPress={() =>
                router.push({
                  pathname: ERouteTable.DETAIL_LESSON,
                  params: {
                    coursesId: nextLesson.id,
                    score: nextLesson.score?.score ?? 0,
                    totalScore: nextLesson.score?.totalScore ?? 100,
                  },
                })
              }
            >
              <Text className="text-white text-sm opacity-90">Tiếp tục học</Text>
              <Text className="text-white text-lg font-bold mt-1">{nextLesson.title}</Text>
            </TouchableOpacity>
          )}

          {/* 4️⃣ CATEGORY TABS */}
          <ScrollView horizontal showsHorizontalScrollIndicator={false} className="mt-6">
            {categoriesQuery.data?.map((cat) => {
              const isActive = cat.id === activeTab
              return (
                <TouchableOpacity
                  key={cat.id}
                  onPress={() => setActiveTab(cat.id)}
                  className={`mr-3 px-4 py-2 rounded-full ${isActive ? 'bg-green-600' : 'bg-white'}`}
                >
                  <Text
                    className={`font-semibold text-sm ${isActive ? 'text-white' : 'text-gray-700'}`}
                  >
                    {cat.title}
                  </Text>
                </TouchableOpacity>
              )
            })}
          </ScrollView>

          {/* 5️⃣ LESSON GRID */}
          <View className="mt-6 mb-2">
            <Text className="text-xl font-extrabold text-gray-900">Bài học</Text>
          </View>

          {learningItemsQuery.isLoading ? (
            <ActivityIndicator className="mt-10" color="#22c55e" />
          ) : (
            <FlatList
              data={toEvenArrayWithPlaceholder(learningItemsQuery.data || [])}
              keyExtractor={(item, index) =>
                item.id !== -1 ? String(item.id) : `placeholder-${index}`
              }
              numColumns={2}
              scrollEnabled={false}
              columnWrapperStyle={{ gap: 12 }}
              contentContainerStyle={{ paddingBottom: 32 }}
              renderItem={({ item }) =>
                item.isPlaceholder ? (
                  <View className="flex-1 h-[180px]" />
                ) : (
                  <ItemLessonHome
                    data={item}
                    onPress={() =>
                      router.push({
                        pathname: ERouteTable.DETAIL_LESSON,
                        params: {
                          coursesId: item.id,
                          score: item.score?.score ?? 0,
                          totalScore: item.score?.totalScore ?? 100,
                        },
                      })
                    }
                  />
                )
              }
            />
          )}
        </ScrollView>
      </View>
    </AppBackground>
  )
}
