function TutorialModal({ setTutorial }) {
  return (
    <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex justify-center items-center z-50">
      <div className="bg-white rounded-2xl p-8 w-[90%] max-w-xl">
        <h2 className="text-2xl font-bold mb-5">
          Watch Tutorial
        </h2>

        <div className="aspect-video rounded-xl overflow-hidden">
          <iframe
            width="100%"
            height="100%"
            src="https://www.youtube.com/embed/dQw4w9WgXcQ"
            title="Tutorial"
            allowFullScreen
          />
        </div>

        <button
          onClick={() => setTutorial(false)}
          className="mt-5 bg-black text-white px-5 py-2 rounded-lg"
        >
          Close
        </button>
      </div>
    </div>
  );
}

export default TutorialModal;