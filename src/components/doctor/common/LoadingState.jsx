import React from "react";

const LoadingState = ({ message = "Loading..." }) => (
  <div className="flex items-center justify-center py-10">
    <div className="flex flex-col items-center gap-2 text-slate-500">
      <div className="h-8 w-8 border-2 border-blue-500 border-t-transparent rounded-full animate-spin" />
      <p className="text-sm">{message}</p>
    </div>
  </div>
);

export default LoadingState;
