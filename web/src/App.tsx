import { Header } from "./components/Header";
import { Sidebar } from "./components/Sidebar";
import { useCollapsed } from "./hooks/useCollapsed";
import { useHashTab } from "./hooks/useHashTab";

function App() {
  const [tab, setTab] = useHashTab();
  const [collapsed, toggle] = useCollapsed();
  return (
    <>
      <div className="app">
        <Header status="local" account={null} />
        <main id="view" className={`v-${tab}`}>
          <section className="card">
            <h2>Tab: {tab}</h2>
          </section>
        </main>
      </div>
      <Sidebar tab={tab} onTab={setTab} collapsed={collapsed} onToggle={toggle} account={null} />
    </>
  );
}

export default App;
