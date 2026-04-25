export default function LoginModal() {
  return (
    <div className="fixed inset-0 flex items-center justify-center bg-white/40">
      <div className="relative w-full max-w-md rounded-2x6 bg-white p-6 shadow-xl">

        {/* Close Button */}
        <button className="absolute right-4 top-4 text-gray-500 hover:text-black">
          ✕
        </button>

        {/* Title */}
        <h2 className="text-2xl font-semibold text-center mb-2">
          Log in or sign up
        </h2>

        <p className="text-center text-gray-500 text-sm mb-6">
          You’ll get smarter responses and can upload files, images, and more.
        </p>

        {/* Buttons */}
        <div className="space-y-3">

          <button className="w-full border rounded-full py-2 flex items-center justify-center gap-2 hover:bg-gray-100">
            <img src="https://www.svgrepo.com/show/475656/google-color.svg" className="w-5 h-5" />
            Continue with Google
          </button>

          <button className="w-full border rounded-full py-2 flex items-center justify-center gap-2 hover:bg-gray-100">
            <img src="https://www.svgrepo.com/show/303128/apple-logo.svg" className="w-5 h-5" />
            Continue with Apple
          </button>

          <button className="w-full border rounded-full py-2 flex items-center justify-center gap-2 hover:bg-gray-100">
            📞 Continue with phone
          </button>
        </div>

        {/* Divider */}
        <div className="flex items-center my-6">
          <hr className="flex-grow border-gray-300" />
          <span className="px-2 text-gray-400 text-sm">OR</span>
          <hr className="flex-grow border-gray-300" />
        </div>

        {/* Email Input */}
        <input
          type="email"
          placeholder="Email address"
          className="w-full border rounded-full px-4 py-2 mb-4 focus:outline-none focus:ring-2 focus:ring-black"
        />

        {/* Continue Button */}
        <button className="w-full bg-black text-white rounded-full py-2 hover:opacity-90">
          Continue
        </button>

      </div>
    </div>
  );
}