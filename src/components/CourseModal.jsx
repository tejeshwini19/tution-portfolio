export default function CourseModal({ open, onClose, course }) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center px-4 z-50">
      <div className="bg-white rounded-2xl p-6 w-full max-w-lg shadow-lg relative">
        
        {/* TITLE */}
        <h3 className="font-bold text-2xl">{course?.title}</h3>

        <p className="text-slate-500 mt-1">
          {course?.subtitle || "Course overview"}
        </p>

        {/* CONTENT */}
        <div className="mt-4 space-y-3 text-sm">
          <p>
            {course?.description ||
              "This course helps students strengthen core concepts, build confidence, and perform better academically."}
          </p>

          <ul className="list-disc ml-5 space-y-1">
            <li>Concept-based teaching</li>
            <li>Practice worksheets & activities</li>
            <li>Weekly tests + performance tracking</li>
            <li>Doubt solving sessions</li>
          </ul>

          <p className="mt-2">
            <strong>Mode:</strong> Online or Offline
            <br />
            <strong>Duration:</strong> Placeholder duration
            <br />
            <strong>Schedule:</strong> Placeholder timing
          </p>
        </div>

        {/* BUTTON */}
        <button
          className="mt-6 bg-green-600 text-white px-4 py-2 rounded w-full"
          onClick={onClose}
        >
          Close
        </button>
      </div>
    </div>
  );
}
