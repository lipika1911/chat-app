import Chat from "./components/Chat";
import Sidebar from "./components/Sidebar";

const App = () => {
  return (
    <div className="flex min-h-screen bg-blue-50">
      <aside className="w-1/4 p-4">
        <Sidebar />
      </aside>
      <main className="flex-1 bg-white p-8 mt-2 mx-2 rounded-t-2xl border border-gray-100">
        <Chat />
      </main>
    </div>
  );
};

export default App;
