import PlatterHero from '../components/PlatterHero.jsx'
import Story from '../components/Story.jsx'
import Process from '../components/Process.jsx'
import ClipReveal from '../components/ClipReveal.jsx'
import TableMenu from '../components/TableMenu.jsx'
import FireStats from '../components/FireStats.jsx'
import KitchenGrid from '../components/KitchenGrid.jsx'
import VisitSection from '../components/VisitSection.jsx'

export default function Home() {
  return (
    <>
      <PlatterHero />
      <KitchenGrid />
      <Story />
      <Process />
      <ClipReveal />
      <TableMenu />
      <FireStats />
      <VisitSection />
    </>
  )
}
