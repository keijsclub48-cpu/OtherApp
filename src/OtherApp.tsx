import React from "react";

const OtherApp: React.FC = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-yellow-50">
      <div className="bg-white p-8 rounded-3xl shadow text-center">
        <h1 className="text-3xl font-bold text-yellow-600 mb-4">Other App</h1>
        <p className="text-gray-500 mb-6">まだ未実装です。ダミー画面です。</p>
        
        {/* Link ではなく <a> タグを使い、Hub の URL を直接指定する */}
        <a
          href="http://app.voca-nical.com"
          className="inline-block px-6 py-3 bg-yellow-600 text-white rounded-xl hover:bg-yellow-700 transition-colors"
        >
          Hub に戻る
        </a>
      </div>
    </div>
  );
};

export default OtherApp;