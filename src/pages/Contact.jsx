export default function Contact() {
  return (
    <section className="max-w-4xl mx-auto py-14 px-4">
      <h2 className="text-2xl font-bold mb-4">Contact Us</h2>

      <p className="text-sm">
        Phone: 9035190111 / 9975985314
        <br />
        Address: Next to Blooming Budz Preschool, Singanayakanhalli
      </p>

      <form className="mt-6 grid gap-4">
        <input className="border p-2 rounded" placeholder="Your Name" />
        <input className="border p-2 rounded" placeholder="Phone" />
        <textarea className="border p-2 rounded" placeholder="Message" />

        <button className="bg-green-600 text-white px-4 py-2 rounded">
          Submit
        </button>
      </form>
    </section>
  );
}
