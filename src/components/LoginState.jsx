import { useState } from "react";
export default function Login() {
  const data = { email: "", password: "" };
  const [userData, setUserData] = useState(data);

  function handleChangeData(e) {
    const name = e.target.name;
    const value = e.target.value;
    setUserData({ ...userData, [name]: value });
  }

  function handleSubmit(e) {
    e.preventDefault();
    console.log(userData);
  }
  return (
    <>
      <div className=" w-1/2 backdrop-blur-xl bg-black/50 border border-white/10 rounded-xl justify-center flex flex-col gap-3 p-10 px-20 white-shadow">
        <h1 className="text-white text-5xl">Login</h1>
        <p className="text-gray-500 text-sm">
          Please enter your mail and password!
        </p>
        <form className="flex flex-col gap-3 w-full" onSubmit={handleSubmit}>
          <label className="text-white text-sm" htmlFor="email">
            Mail
          </label>
          <input
            id="email"
            type="email"
            name="email"
            placeholder="Email"
            className="bg-gray-800 rounded-xl border border-white p-1 w-full text-gray-500 "
            onChange={handleChangeData}
          />

          <label className="text-white text-sm" htmlFor="password">
            Şifre
          </label>
          <input
            id="password"
            type="password"
            name="password"
            placeholder="Password"
            className="bg-gray-800 rounded-xl border border-white p-1 w-full text-gray-500 "
            onChange={handleChangeData}
          />

          <div className="flex justify-between items-center p-5">
            <button className="bg-linear-to-t from-sky-900 to-indigo-900 rounded-xl p-1 px-4 text-white hover:from-sky-950 hover:to-indigo-950 transition">
              Submit
            </button>

            <button className="bg-gray-800 rounded-xl p-1 px-5 text-white hover:bg-black/70 transition">
              Reset
            </button>
          </div>
        </form>
      </div>
    </>
  );
}
