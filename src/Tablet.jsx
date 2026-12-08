import { useAuth } from "./AuthContext";

export default function Tablet() {
  const { authenticate } = useAuth();

  async function handleSubmit(event) {
    event.preventDefault();

    try {
      await authenticate();
    } catch (error) {
      console.error(error);
    }
  }

  return (
    <section>
      <p>
        Your name echoes against the gate. The two badgers furrow their brows,
        and the one on the right beckons you closer.
      </p>

      <p>The guardian explains that only those with a pure heart may enter.</p>

      <p>
        You must place your hand on the stone tablet to reveal your true self.
      </p>

      <p>
        The badger presents a rectangular stone tablet decorated with intricate
        carvings.
      </p>

      <form onSubmit={handleSubmit}>
        <button type="submit">Place your palm upon the tablet.</button>
      </form>
    </section>
  );
}
