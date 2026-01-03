import { FlatList, ImageBackground, Text, View, Dimensions, Pressable } from 'react-native'
import { useRef, useState } from 'react'
import { ONBOARDING_DATA } from '@/constants/onboarding'
import { router } from 'expo-router'
import { ERouteTable } from '@/constants/route-table'
import AppButton from '@/components/common/AppButton'

const { width } = Dimensions.get('window')

export default function Onboarding() {
  const flatListRef = useRef<FlatList>(null)
  const [index, setIndex] = useState(0)

  const isLast = index === ONBOARDING_DATA.length - 1

  const handleNext = () => {
    if (isLast) {
      router.replace(ERouteTable.SIGIN_IN)
    } else {
      flatListRef.current?.scrollToIndex({ index: index + 1 })
    }
  }

  const handleSkip = () => {
    router.replace(ERouteTable.SIGIN_IN)
  }

  return (
    <View className="flex-1 bg-black">
      {/* Skip */}
      <Pressable
        onPress={handleSkip}
        className="absolute top-12 right-6 z-20 px-4 py-2 rounded-full bg-white/70"
      >
        <Text className="text-green-700 font-semibold">Bỏ qua</Text>
      </Pressable>

      <FlatList
        ref={flatListRef}
        data={ONBOARDING_DATA}
        keyExtractor={(_, i) => i.toString()}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onMomentumScrollEnd={(e) => {
          const i = Math.round(e.nativeEvent.contentOffset.x / width)
          setIndex(i)
        }}
        renderItem={({ item }) => (
          <View style={{ width }} className="flex-1">
            {/* Hero Image */}
            <ImageBackground source={item.image} resizeMode="cover" className="flex-1">
              {/* Gradient Overlay */}
              <View className="absolute inset-0 bg-black/20" />

              {/* Bottom Content Card */}
              <View className="absolute bottom-0 w-full px-6 pb-10">
                <View className="rounded-3xl bg-white/90 px-6 py-8">
                  <Text className="text-center text-2xl font-extrabold text-green-800">
                    {item.title}
                  </Text>

                  <Text className="text-center mt-3 text-base text-green-700 leading-relaxed">
                    {item.description}
                  </Text>

                  {/* Indicator */}
                  <View className="flex-row justify-center gap-2 mt-6">
                    {ONBOARDING_DATA.map((_, i) => (
                      <View
                        key={i}
                        className={`h-2 rounded-full transition-all ${
                          i === index ? 'w-6 bg-green-600' : 'w-2 bg-green-300'
                        }`}
                      />
                    ))}
                  </View>

                  {/* Button */}
                  <View className="mt-6 items-center">
                    <AppButton
                      title={isLast ? 'Bắt đầu học' : 'Tiếp theo'}
                      className="w-full"
                      onPress={handleNext}
                    />
                  </View>
                </View>
              </View>
            </ImageBackground>
          </View>
        )}
      />
    </View>
  )
}
