export default defineAppConfig({
  pages: [
    'pages/queue/index',
    'pages/calling/index',
    'pages/ledger/index',
    'pages/mine/index',
    'pages/counter-detail/index',
    'pages/order-detail/index',
    'pages/stall-setting/index'
  ],
  window: {
    backgroundTextStyle: 'light',
    navigationBarBackgroundColor: '#FF6B35',
    navigationBarTitleText: '美食广场订餐',
    navigationBarTextStyle: 'white',
    backgroundColor: '#FFF5F0'
  },
  tabBar: {
    color: '#86909C',
    selectedColor: '#FF6B35',
    backgroundColor: '#FFFFFF',
    borderStyle: 'white',
    list: [
      {
        pagePath: 'pages/queue/index',
        text: '取号排队'
      },
      {
        pagePath: 'pages/calling/index',
        text: '叫号管理'
      },
      {
        pagePath: 'pages/ledger/index',
        text: '对账明细'
      },
      {
        pagePath: 'pages/mine/index',
        text: '我的'
      }
    ]
  }
})
