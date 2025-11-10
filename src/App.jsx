import React from "react";
import { CiSearch } from "react-icons/ci";
import Employees from "./Components/Employees";
import CreateBtn from "./Components/CreateBtn";


const App = () => {

  return (
    <div className=" h-screen w-full">
      <div className=" h-16 flex justify-between ml-3 mr-3 mt-3">
        <h1 className="text-3xl font-bold ">Employees</h1>
         <CreateBtn/>
      
      </div>

      <div>
        <div className=" h-screen  m-2.5 relative bg-gray-200">
          <div className="flex justify-end ">
            <div className=" h-9 w-96 flex items-center p-2 rounded-md gap-1 mt-4 bg-white mr-2">
              <CiSearch />
              <input
                className=" border-none outline-none  "
                type="text"
                placeholder="Search"
              />
            </div>
          </div>

          {/* create new employee */}

          <div className="  ">
            <div className=" bg-amber-200 w-[1000px]  mt-9">
              <ul className="flex justify-around">
                <li>ID</li>
                <li>Name</li>
                <li>Age</li>
                <li>Join Date</li>
                <li>Department</li>
                <li>Full Time</li>
              </ul>
            </div>

            <div className="flex">
              <Employees/>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;
