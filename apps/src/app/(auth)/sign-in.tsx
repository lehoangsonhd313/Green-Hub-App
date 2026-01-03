import {
  Image,
  ImageBackground,
  Pressable,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native'
import React, { useState } from 'react'
import { useRouter } from 'expo-router'
import { ERouteTable } from '@/constants/route-table'
import { images } from '@/constants'
import { Ionicons } from '@expo/vector-icons'
import { useAuth } from '@/hooks/useAuth'
import { useForm, Controller } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup'
import * as yup from 'yup'

/* ---------------- Schema ---------------- */
const schema = yup.object({
  email: yup.string().email('Email không hợp lệ').required('Vui lòng nhập email'),
  password: yup.string().min(6, 'Tối thiểu 6 ký tự').required('Vui lòng nhập mật khẩu'),
})

type FormData = {
  email: string
  password: string
}

export default function SignIn() {
  const [loading, setLoading] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  const router = useRouter()
  const { signInMutation } = useAuth()

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>({
    resolver: yupResolver(schema),
    defaultValues: { email: '', password: '' },
  })

  const onSubmit = async (data: FormData) => {
    try {
      setLoading(true)
      await signInMutation.mutateAsync(data)
    } finally {
      setLoading(false)
    }
  }

  return (
    <ImageBackground
      source={images.bgAuth}
      resizeMode="cover"
      className="flex-1 justify-center px-6"
    >
      {/* Gradient overlay (dịu hơn black) */}
      <View className="absolute inset-0 bg-gradient-to-b from-green-900/20 via-white/40 to-white/80" />

      {/* Auth Card */}
      <View className="rounded-[28px] bg-white/85 px-6 py-8 shadow-2xl">
        {/* Logo */}
        <View className="items-center mb-6">
          <Image source={images.logoApp} className="w-[200px] h-[80px]" resizeMode="contain" />
        </View>

        {/* Heading */}
        <Text className="text-2xl font-extrabold text-center text-green-900">
          Chào mừng trở lại 🌱
        </Text>
        <Text className="text-center text-green-800/70 mt-2 mb-8 leading-relaxed">
          Tiếp tục hành trình học tập xanh cùng GreenHub
        </Text>

        {/* Email */}
        <Controller
          control={control}
          name="email"
          render={({ field: { onChange, value } }) => (
            <View className="mb-4">
              <View className="flex-row items-center rounded-2xl bg-[#F8FAFC] px-4 py-3">
                <Ionicons name="mail-outline" size={20} color="#22C55E" />
                <TextInput
                  placeholder="Email"
                  placeholderTextColor="#94A3B8"
                  className="flex-1 ml-3 text-base text-[#0F172A]"
                  autoCapitalize="none"
                  keyboardType="email-address"
                  value={value}
                  onChangeText={onChange}
                />
              </View>
              {errors.email && (
                <Text className="text-red-500 text-xs mt-1">{errors.email.message}</Text>
              )}
            </View>
          )}
        />

        {/* Password */}
        <Controller
          control={control}
          name="password"
          render={({ field: { onChange, value } }) => (
            <View className="mb-2">
              <View className="flex-row items-center rounded-2xl bg-[#F8FAFC] px-4 py-3">
                <Ionicons name="lock-closed-outline" size={20} color="#22C55E" />
                <TextInput
                  placeholder="Mật khẩu"
                  placeholderTextColor="#94A3B8"
                  className="flex-1 ml-3 text-base text-[#0F172A]"
                  secureTextEntry={!showPassword}
                  value={value}
                  onChangeText={onChange}
                />
                <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
                  <Ionicons
                    name={showPassword ? 'eye-outline' : 'eye-off-outline'}
                    size={20}
                    color="#64748B"
                  />
                </TouchableOpacity>
              </View>
              {errors.password && (
                <Text className="text-red-500 text-xs mt-1">{errors.password.message}</Text>
              )}
            </View>
          )}
        />

        {/* Forgot */}
        {/* <TouchableOpacity
          className="items-end mb-6"
          onPress={() => router.push(ERouteTable.FORGOT_PASSWORD)}
        >
          <Text className="text-sm text-green-700 font-medium">Quên mật khẩu?</Text>
        </TouchableOpacity> */}

        {/* CTA */}
        <Pressable
          onPress={handleSubmit(onSubmit)}
          disabled={loading}
          className={`h-12 rounded-2xl items-center justify-center bg-green-600 ${
            loading ? 'opacity-60' : ''
          }`}
        >
          <Text className="text-white text-base font-semibold">
            {loading ? 'Đang đăng nhập...' : 'Đăng nhập'}
          </Text>
        </Pressable>

        {/* Sign up */}
        <Pressable onPress={() => router.push(ERouteTable.SIGIN_UP)}>
          <Text className="text-center text-sm text-green-800/70 mt-6">
            Chưa có tài khoản? <Text className="font-semibold text-green-700">Đăng ký</Text>
          </Text>
        </Pressable>
      </View>
    </ImageBackground>
  )
}
