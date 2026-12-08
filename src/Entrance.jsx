import { useAuth } from "./AuthContext";

/** Users can enter their name to receive a token from the API. */
export default function Entrance() {
  const { signup } = useAuth();

  async function handleSubmit(event) {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    const username = formData.get("name");

    try {
      await signup(username);
    } catch (error) {
      console.error(error);
    }
  }

  return (
    <>
      <h1>Cave Entrance</h1>
      <p>Your journey has brought you to the base of a rocky mountain.</p>
      <p>
        The quickest path forward is through the mountain&apos;s winding
        tunnels, but a sturdy metal gate sits closed before you.
      </p>
      <p>
        Two giant badgers stand guard on either side of the gate, with their
        eyes fixed on you. The one on the left opens its mouth, and with a deep,
        rumbling voice, it asks, &quot;Who approaches? Speak your name.&quot;
      </p>

      <form onSubmit={handleSubmit}>
        <label>
          Name
          <input name="name" required />
        </label>
        <button>Respond</button>
      </form>
    </>
  );
}
