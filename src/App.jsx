import Login from "./components/Login";
import Register from "./components/Register";

export default function App() {
  return (
    <>
      <Main>
        <Register />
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
