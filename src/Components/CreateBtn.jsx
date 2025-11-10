import React from "react";
import { IoIosRefresh } from "react-icons/io";

const CreateBtn = () => {
    const refreshPage = () => {
      window.location.reload();
    };
    
  return (
    <div>
      <div className="flex justify-center items-center gap-1">
        <div className=" border-2 h-9 w-9 border-gray-300 rounded-md flex justify-center items-center cursor-pointer">
          <IoIosRefresh />
        </div>
        <button
          onClick={refreshPage}
          className="bg-black h-9 w-20 rounded-[5px] text-white cursor-pointer"
        >
          + Create
        </button>
      </div>
    </div>
  );
};

export default CreateBtn;
