
const STT = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Speech-to-Text Service</h1>
          <p className="text-gray-600">Practice your debate skills with our advanced speech recognition technology.</p>
        </div>
        
        <div className="bg-white rounded-lg shadow-lg overflow-hidden">
          <iframe
            src="https://stt.mydebate.ai/"
            className="w-full h-[800px] border-0"
            title="MyDebate.ai Speech-to-Text Service"
          />
        </div>
      </div>
    </div>
  );
};

export default STT;
