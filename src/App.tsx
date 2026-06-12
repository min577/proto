import { useState } from 'react'
import { useStore } from './store/useStore'
import Onboarding from './screens/Onboarding'
import Home from './screens/Home'
import Explore from './screens/Explore'
import Library from './screens/Library'
import Profile from './screens/Profile'
import TabBar, { type Tab } from './components/TabBar'
import OneLinerSheet from './components/OneLinerSheet'

export default function App() {
  const me = useStore((s) => s.me)
  const [tab, setTab] = useState<Tab>('home')

  // 온보딩 미완료 → 온보딩
  if (!me) {
    return (
      <div className="min-h-dvh bg-bg text-text">
        <Onboarding />
      </div>
    )
  }

  return (
    <div className="min-h-dvh bg-bg text-text">
      {tab === 'home' && <Home />}
      {tab === 'explore' && <Explore />}
      {tab === 'library' && <Library onGoHome={() => setTab('home')} />}
      {tab === 'profile' && <Profile />}

      <TabBar tab={tab} onChange={setTab} />
      <OneLinerSheet />
    </div>
  )
}
