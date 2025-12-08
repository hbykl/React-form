export default function App() {
  return (
    <>
      <Main>
        <Login>
          <LoginForm />
        </Login>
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
function Login({ children }) {
  return (
    <>
      <div className=" w-1/2 backdrop-blur-xl bg-black/50 border border-white/10 rounded-xl justify-center flex flex-col gap-3 p-10 px-20 white-shadow">
        <h1 className="text-white text-5xl">Login</h1>
        <p className="text-gray-500 text-sm">
          Please enter your login and password!
        </p>
        {children}
      </div>
    </>
  );
}
function LoginForm() {
  return (
    <form className="flex flex-col gap-3 w-full">
      <label className="text-white text-sm" htmlFor="email">
        Mail
      </label>
      <input
        id="email"
        type="email"
        placeholder="Email"
        className="bg-gray-800 rounded-xl border border-white p-1 w-full text-gray-500 "
      />

      <label className="text-white text-sm" htmlFor="password">
        Şifre
      </label>
      <input
        id="password"
        type="password"
        placeholder="Password"
        className="bg-gray-800 rounded-xl border border-white p-1 w-full text-gray-500 "
      />

      <div className="flex justify-between p-5">
        <button className="bg-linear-to-t from-sky-900 to-indigo-900 rounded-xl p-1 px-4 text-white hover:from-sky-950 hover:to-indigo-950 transition">
          Submit
        </button>

        <button className="bg-gray-800 rounded-xl p-1 px-5 text-white hover:bg-black/70 transition">
          Reset
        </button>
      </div>
    </form>
  );
}
