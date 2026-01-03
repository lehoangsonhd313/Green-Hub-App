import React from 'react'
import { Tabs } from 'expo-router'
import { View } from 'react-native'
import IconHome from '~/assets/icon-svg/BottomTab/IconHome'
import IconHomeActive from '~/assets/icon-svg/BottomTab/IconHomeActive'
import IconPractive from '~/assets/icon-svg/BottomTab/IconPractive'
import IconPractiveActive from '~/assets/icon-svg/BottomTab/IconPractiveActive'
import IconRank from '~/assets/icon-svg/BottomTab/IconRank'
import IconRankActive from '~/assets/icon-svg/BottomTab/IconRankActive'
import { Blogger } from 'iconsax-react-native'

const ACTIVE_COLOR = '#36BF9F'
const INACTIVE_COLOR = '#64748B'

const TabsLayout = () => {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,

        tabBarActiveTintColor: ACTIVE_COLOR,
        tabBarInactiveTintColor: INACTIVE_COLOR,

        tabBarStyle: {
          height: 64,
          paddingTop: 6,
          paddingBottom: 6,
          borderTopWidth: 0.5,
          borderTopColor: '#E5E7EB',
          backgroundColor: '#FFFFFF',
        },

        tabBarLabelStyle: {
          fontSize: 10,
          marginTop: 2,
          fontWeight: '500',
        },

        tabBarItemStyle: {
          paddingVertical: 2,
        },
      }}
    >
      <Tabs.Screen
        name="home"
        options={{
          title: 'Khám phá',
          tabBarIcon: ({ color }) => (color === ACTIVE_COLOR ? <IconHomeActive /> : <IconHome />),
        }}
      />

      <Tabs.Screen
        name="practice"
        options={{
          title: 'Trò chơi',
          tabBarIcon: ({ color }) =>
            color === ACTIVE_COLOR ? <IconPractiveActive /> : <IconPractive />,
        }}
      />

      <Tabs.Screen
        name="play-situation"
        options={{
          title: 'Hoạt động',
          tabBarIcon: ({ color }) => (
            <Blogger
              size={22}
              variant="Broken"
              color={color === ACTIVE_COLOR ? ACTIVE_COLOR : INACTIVE_COLOR}
            />
          ),
        }}
      />

      <Tabs.Screen
        name="rank"
        options={{
          title: 'Xếp hạng',
          tabBarIcon: ({ color }) => (color === ACTIVE_COLOR ? <IconRankActive /> : <IconRank />),
        }}
      />
    </Tabs>
  )
}

export default TabsLayout
