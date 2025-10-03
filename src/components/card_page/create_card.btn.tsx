import { PlusIcon } from "lucide-react";

export const CreateCardButton = (props: {}) => {
  return (
    <button className="border-1 rounded px-4 h-7  flex flex-row justify-center items-center">
      <PlusIcon size={13} />
      <p className="text-sm ml-2">Create card</p>
    </button>
  );
};
