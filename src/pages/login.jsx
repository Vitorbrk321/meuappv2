export default function Login({ onLogin }) {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100 p-6">
      <div className="bg-white shadow-lg rounded-2xl p-8 w-full max-w-sm">
        <h1 className="text-2xl font-bold text-center mb-6">Login</h1>

        <input
          type="text"
          placeholder="Usuário"
          className="w-full border rounded-lg p-2 mb-3"
        />

        <input
          type="password"
          placeholder="Senha"
          className="w-full border rounded-lg p-2 mb-5"
        />

        <button
          onClick={onLogin}
          className="w-full bg-indigo-600 text-white py-2 rounded-lg"
        >
          Entrar
        </button>
      </div>
    </div>
  );
}
