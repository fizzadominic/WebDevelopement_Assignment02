import React from "react";
import { RiDeleteBin6Line } from "react-icons/ri";
import { CiEdit } from "react-icons/ci";
import { useState } from "react";
import CreateBtn from "./CreateBtn";
import { FcDepartment } from "react-icons/fc";

const Employees = () => {
  const [data, setData] = useState([]);


  const [id, setId] = useState("")
  const [name, setName] = useState("")
  const [age, setAge] = useState("")
  const [joinDate, setJoinDate] = useState("")
  const [department, setDepartment] = useState("")
  const [type, setType] = useState("")
  
  const addEmployee  = ()=>{
    const newEmployee = {
      id,
      name,
      age,
      date : joinDate,
      department,
      type
    };

    setData([...data, newEmployee]);

    setId("");
    setName("");
    setAge("");
    setJoinDate("");
    setDepartment("");
    setType("");

  };
  
  return (
    <div className="flex flex-col mt-3">
      <div className="flex">
        <div className="bg-white flex justify-around w-[1000px]">
          <input
            className="outline-none"
            type="number"
            placeholder=" Enter ID"
            value={id}
            onChange={(e) => {
              setId(e.target.value);
            }}
          />

          <input
            className="outline-none"
            type="string"
            placeholder="Enter name"
            value={name}
            onChange={(e) => {
              setName(e.target.value);
            }}
          />

          <input
            className="outline-none"
            type="number"
            placeholder="Enter age"
            value={age}
            onChange={(e) => {
              setAge(e.target.value);
            }}
          />
          <input
            className="outline-none"
            type="Date "
            placeholder="Enter Join date"
            value={joinDate}
            onChange={(e) => {
              setJoinDate(e.target.value);
            }}
          />
          <input
            className="outline-none"
            type=""
            placeholder="Enter Department"
            value={department}
            onChange={(e) => {
              setDepartment(e.target.value);
            }}
          />
          <input
            className="outline-none"
            type="string"
            placeholder="Full/part"
            value={type}
            onChange={(e) => {
              setType(e.target.value);
            }}
          />
        </div>

        <div className="flex ml-2.5  gap-2">
          <div onClick={addEmployee}>
            <CreateBtn />
          </div>
        </div>
      </div>

      <div className="flex mt-2">
        <div className=" w-[1000px] h-9 ">
          {data.map((item, index) => {
            return (
              <ul key={index}>
                <li>{item.id}</li>
                <li>{item.name}</li>
                <li>{item.age}</li>
                <li>{item.date}</li>
                <li>{item.department}</li>
                <li>{item.type}</li>
                <div className="flex gap-1">
                  <div className="border-2 h-9 w-9 border-gray-300 rounded-md flex justify-center items-center cursor-pointer">
                    <CiEdit />
                  </div>
                  <div className="border-2 h-9 w-9 border-gray-300 rounded-md flex justify-center items-center cursor-pointer">
                    <RiDeleteBin6Line />
                  </div>
                </div>
              </ul>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Employees;









