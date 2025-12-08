import Login from "./components/Login";

export default function App() {
  return (
    <>
      <Main>
        <Login />
      </Main>
    </>
  );
}
function Main({ children }) {
  return (
    <>
      <div className="h-screen w-full bg-linear-to-t from-sky-900 to-indigo-900 flex items-center justify-center">
        {children}
      </div>
    </>
  );
}
