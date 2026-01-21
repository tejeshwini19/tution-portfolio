export default function Footer() {
  return (
    <footer className="bg-slate-100 mt-16 p-8">
      <div className="max-w-6xl mx-auto grid gap-6 md:grid-cols-3">
        <div>
          <h3 className="font-semibold text-lg">Kalika Academy</h3>
          <p className="text-sm mt-2">
            After School Preparation • Preschool to 12th Grade
          </p>
        </div>

        <div>
          <h4 className="font-semibold">Address</h4>
          <p className="text-sm mt-2">
            Next to Blooming Budz Preschool,
            <br />
            Singanayakanhalli
          </p>
        </div>

        <div>
          <h4 className="font-semibold">Contact</h4>
          <p className="text-sm mt-2">
            9035190111 / 9975985314
            <br />
            Placeholder email
          </p>
        </div>
      </div>

      <p className="text-center text-xs mt-6">
        © {new Date().getFullYear()} Kalika Academy
      </p>
    </footer>
  );
}
