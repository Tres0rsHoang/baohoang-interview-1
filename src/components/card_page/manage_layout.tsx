import { Filter } from "lucide-react";

export default function ManageLayout() {
  return (
    <div className="mt-5">
      <div className="flex flex-row gap-5 items-center">
        <button className="h-8 border-1 rounded p-2 flex flex-row items-center">
          <Filter size={15} className="mr-2" />
          <p>Filters</p>
        </button>
        <div>
          <p className="text-sm"> | No filter applied </p>
        </div>
      </div>
      <div className="flex flex-row mt-5">
        <div className="grid grid-cols-2 w-[60%]">
          <p className="border-b-1">Card holders</p>
          <p className="border-b-1">Card</p>
        </div>
      </div>
    </div>
  );
}
