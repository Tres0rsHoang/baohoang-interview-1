"use client";
import { useForm } from "react-hook-form";
import { InputField } from "../form/input.field";
import { CommandIcon, SearchIcon } from "lucide-react";

interface SearchData {
  name: string;
}
export default function SearchField() {
  const {
    register,
    formState: { errors },
  } = useForm<SearchData>();

  return (
    <div className="w-96 h-10 border-1 rounded flex items-center">
      <SearchIcon className="ml-2" />
      <InputField
        placeholder="Search or Jump to"
        name={"name"}
        register={register}
        error={errors.name}
        className="ml-2 bg-transparent w-full"
      />
      <CommandIcon size={20} className="bg-[#d5dae0] rounded p-1 mr-2" />
      <div className="flex items-center justify-center bg-[#d5dae0] rounded p-1 w-5 h-5 mr-2">
        <p className="text-[0.7rem]">k</p>
      </div>
    </div>
  );
}
