import { View, Text } from '@tarojs/components'
import './index.scss'

export default function Mine () {
  const menuItems = [
    { icon: '📊', title: '学习数据中心', desc: '查看学习数据统计' },
    { icon: '📚', title: '我的题库', desc: '管理已生成的题目' },
    { icon: '⭐', title: '收藏题目', desc: '收藏的题目列表' },
    { icon: '⚙️', title: '设置', desc: '应用设置' },
    { icon: '❓', title: '帮助与反馈', desc: '常见问题与建议' },
    { icon: 'ℹ️', title: '关于我们', desc: '应用信息' }
  ]

  return (
    <View className='mine'>
      {/* 用户信息卡片 */}
      <View className='user-section'>
        <View className='user-card'>
          <View className='avatar'>
            <Text className='avatar-text'>👤</Text>
          </View>
          <View className='user-info'>
            <Text className='user-name'>学习者</Text>
            <Text className='user-level'>Lv.5 闯关达人</Text>
          </View>
          <View className='user-stats'>
            <View className='stat-item'>
              <Text className='stat-value'>12</Text>
              <Text className='stat-label'>闯关</Text>
            </View>
            <View className='stat-item'>
              <Text className='stat-value'>78%</Text>
              <Text className='stat-label'>正确率</Text>
            </View>
            <View className='stat-item'>
              <Text className='stat-value'>5</Text>
              <Text className='stat-label'>领域</Text>
            </View>
          </View>
        </View>
      </View>

      {/* 功能菜单 */}
      <View className='menu-section'>
        {menuItems.map((item, idx) => (
          <View key={idx} className='menu-item'>
            <View className='menu-left'>
              <Text className='menu-icon'>{item.icon}</Text>
              <View className='menu-info'>
                <Text className='menu-title'>{item.title}</Text>
                <Text className='menu-desc'>{item.desc}</Text>
              </View>
            </View>
            <Text className='menu-arrow'>›</Text>
          </View>
        ))}
      </View>

      {/* 版本信息 */}
      <View className='version-info'>
        <Text className='version-text'>AI闯关学习 v1.0.0</Text>
      </View>
    </View>
  )
}
