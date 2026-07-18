"use client";

import { useEffect } from "react";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // 콘솔에 에러 로깅
    console.error("Next.js App Error Boundary Caught:", error);
  }, [error]);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-slate-950 text-white p-8">
      <div className="max-w-2xl w-full bg-slate-900 border border-slate-800 rounded-xl p-8 shadow-2xl">
        <h2 className="text-2xl font-bold text-red-500 mb-4">런타임 에러가 발생했습니다</h2>
        <p className="text-slate-400 mb-6">
          아래의 에러 메시지를 복사해서 알려주시면 즉시 해결해 드리겠습니다.
        </p>
        
        <div className="bg-slate-950 border border-slate-800 p-4 rounded-lg overflow-auto mb-6">
          <code className="text-sm text-red-400 font-mono whitespace-pre-wrap">
            {error.message}
          </code>
        </div>
        
        <div className="bg-slate-950 border border-slate-800 p-4 rounded-lg overflow-auto mb-6">
          <code className="text-xs text-slate-500 font-mono whitespace-pre-wrap">
            {error.stack}
          </code>
        </div>

        <button
          onClick={() => reset()}
          className="px-6 py-3 bg-indigo-600 rounded-lg hover:bg-indigo-500 transition-colors font-semibold"
        >
          다시 시도 (새로고침)
        </button>
      </div>
    </div>
  );
}
