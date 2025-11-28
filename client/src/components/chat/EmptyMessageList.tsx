import { forwardRef } from "react";

const EmptyMessageList = forwardRef<HTMLDivElement>((_, ref) => {
  return (
    <div className="flex-1 overflow-y-auto px-6 py-6 bg-gray-900">
      <p className="text-center text-gray-500">No messages yet.</p>
      <div ref={ref} />
    </div>
  );
});

EmptyMessageList.displayName = "EmptyMessageList";

export default EmptyMessageList;

