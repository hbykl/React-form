export default function Register() {
  function handleSubmit(e) {
    e.preventDefault();
    const formData = new FormData(e.target);
    console.log(formData.get("name"));
    console.log(formData.get("email"));
    console.log(formData.get("password"));
    console.log(formData.get("repassword"));
    console.log(formData.getAll("hobbies"));

    const hobbies = formData.getAll("hobbies");
    const data = Object.fromEntries(formData.entries());
    data.hobbies = hobbies;
    console.log(data);
  }
  return (
    <>
      <div className=" w-1/2 backdrop-blur-xl bg-black/50 border border-white/10 rounded-xl justify-center flex flex-col gap-3 p-10 px-20 white-shadow">
        <h1 className="text-white text-5xl">Register</h1>
        <p className="text-gray-500 text-sm">Please enter your info!</p>
        <form className="flex flex-col gap-3 w-full" onSubmit={handleSubmit}>
          <label className="text-white text-sm" htmlFor="name">
            Name
          </label>
          <input
            id="name"
            type="text"
            name="name"
            placeholder="Name"
            className="bg-gray-800 rounded-xl border border-white p-1 w-full text-gray-500 "
          />

          <label className="text-white text-sm" htmlFor="email">
            Mail
          </label>
          <input
            id="email"
            type="email"
            name="email"
            placeholder="Email"
            className="bg-gray-800 rounded-xl border border-white p-1 w-full text-gray-500 "
          />

          <div className="flex flex-row gap-2 mt-2 w-full">
            <div className="flex flex-col w-1/2 gap-3">
              <label className="text-white text-sm" htmlFor="password">
                Şifre
              </label>
              <input
                id="password"
                type="password"
                name="password"
                placeholder="Password"
                className="bg-gray-800 rounded-xl border border-white p-1 w-full text-gray-500 "
              />
            </div>
            <div className="flex flex-col w-1/2 gap-3">
              <label className="text-white text-sm" htmlFor="repassword">
                Şifre Tekrarı
              </label>
              <input
                id="repassword"
                type="password"
                name="repassword"
                placeholder="Re-Password"
                className="bg-gray-800 rounded-xl border border-white p-1 w-full text-gray-500 "
              />
            </div>
          </div>

          <div className="flex flex-col">
            <span className="text-white text-sm underline">Hobiler </span>
            <div className="flex gap-3">
              <input type="checkbox" id="cars" name="hobbies" value="cars" />
              <label htmlFor="cars" className="text-white text-sm">
                Araba
              </label>
            </div>
            <div className="flex gap-3">
              <input
                type="checkbox"
                id="movies"
                name="hobbies"
                value="movies"
              />

              <label htmlFor="movies" className="text-white text-sm">
                Film
              </label>
            </div>
            <div className="flex gap-3">
              <input type="checkbox" id="music" name="hobbies" value="music" />

              <label htmlFor="music" className="text-white text-sm">
                Müzik
              </label>
            </div>
          </div>

          <div className="flex justify-between items-center p-5">
            <button className="bg-linear-to-t from-sky-900 to-indigo-900 rounded-xl p-1 px-4 text-white hover:from-sky-950 hover:to-indigo-950 transition">
              Submit
            </button>

            <button
              type="reset"
              className="bg-gray-800 rounded-xl p-1 px-5 text-white hover:bg-black/70 transition"
            >
              Reset
            </button>
          </div>
        </form>
      </div>
    </>
  );
}
