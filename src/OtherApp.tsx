import React, { useState } from "react";

const OtherApp: React.FC = () => {
  // useEffectを使わず、useStateの初期化時（Lazy Initializer）にURLを解析する
  const [sessionInfo] = useState(() => {
    // サーバーサイドレンダリング(SSR)を考慮する場合は window の存在チェックが必要ですが、
    // クライアント専用アプリならこれでOKです
    const query = new URLSearchParams(typeof window !== "undefined" ? window.location.search : "");
    return {
      userId: query.get("userId") || "未設定",
      sessionId: query.get("sessionId") || "未発行",
    };
  });

  // 環境に応じた Hub の URL 判定
  const hubUrl = import.meta.env.DEV 
    ? "http://localhost:5173" 
    : "https://app.voca-nical.com";

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-900 p-6">
      <div className="bg-white p-8 rounded-[2rem] shadow-2xl text-center max-w-md w-full">
        <h1 className="text-3xl font-black text-emerald-600 mb-2 font-sans">Other App</h1>
        <p className="text-gray-400 text-sm mb-8">Sub Application Demo</p>
        
        <div className="bg-slate-50 rounded-2xl p-6 mb-8 text-left border border-slate-100">
          <h2 className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em] mb-4">Session Data</h2>
          <div className="space-y-4">
            <div>
              <p className="text-[10px] text-slate-400 font-bold uppercase mb-1">User ID</p>
              <p className="text-sm font-mono text-slate-700 break-all bg-white p-2 rounded border border-slate-100">
                {sessionInfo.userId}
              </p>
            </div>
            <div>
              <p className="text-[10px] text-slate-400 font-bold uppercase mb-1">Session ID</p>
              <p className="text-sm font-mono text-slate-700 break-all bg-white p-2 rounded border border-slate-100">
                {sessionInfo.sessionId}
              </p>
            </div>
          </div>
        </div>
        
        <p className="text-gray-500 mb-8 text-sm leading-relaxed">
          Hub からセッションを引き継いで起動しました。<br />
          現在はダミー画面です。
        </p>
        
        <a
          href={hubUrl}
          className="inline-block w-full px-6 py-4 bg-slate-800 text-white rounded-2xl font-bold hover:bg-slate-700 transition-all shadow-lg active:scale-95"
        >
          ← Hub に戻る
        </a>
      </div>
    </div>
  );
};

export default OtherApp;