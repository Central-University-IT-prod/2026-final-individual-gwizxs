import { observer } from "mobx-react-lite"
import { RootStore } from "shared/store/root-store"
import classNames from "../shared/library/ClassNames/classNames"
import { AppRouter } from "./providers/router"
import { useTheme } from './providers/ThemeProvider'
import { RootStoreContext } from "./StoreProvider/ui/StoreProvider"

const rootStore = new RootStore()

const AppContent = observer(() => {
  const { theme } = useTheme()
  return (
    <div className={classNames('app', {}, [theme])}>
      <div className="content-page">
        <AppRouter />
      </div>
    </div>
  )
})

function App() {
  return (
    <RootStoreContext.Provider value={rootStore}>
      <AppContent />
    </RootStoreContext.Provider>
  )
}

export default App
