import Input from "../../components/input";
import Select from "../../components/select";
import Table from "../../components/table";
import {  useState } from "react";
import { fetchData,fetchUpdate } from "../api/fetchData";
import { DarkMode, Update } from "../dummy";
export default function Home() {
  const [result, setResult] = useState([]);
  const [selectedProtocol, setSelectedProtocol] = useState("TCP");
  const [selectedFunctionCode, setSelectedFunctionCode] =
    useState("01 - Read Coils");
  const [formData, setFormData] = useState({
    hostname: "",
    port: 502,
    slaveID: "",
    length: "",
    dataType: "",
    writeValue: "",
    timeout: "",
    // search: "",
    dataAddress: "",
    protocol: selectedProtocol,
  });
  const [darkMode, setDarkMode] = useState(false); 

  const handleInputChange = (key, value) => {
    setFormData((prev) => ({ ...prev, [key]: value }));
  };

  const protocols = [
    { id: "TCP", label: "Modbus TCP" },
    { id: "UDP", label: "Modbus UDP" },
  ];

  const functionCode = [
    { code: "01", label: "01 - Read Coils" },
    { code: "02", label: "02 - Read Discrete Inputs" },
    { code: "03", label: "03 - Read Holding Registers" },
    { code: "04", label: "04 -Read Input Registers" },
    { code: "05", label: "05 - Write Coil" },
    { code: "06", label: "06 - Write Single Register" },
  ];

  const dataTypes =
    selectedFunctionCode == "01 - Read Coils" ||
    selectedFunctionCode == "02 - Read Discrete Inputs" ||
    selectedFunctionCode == "05 - Write Coil"
      ? [{ label: "Boolean (1 Bit)" }]
      : [
          { label: "Hex (2 Byte)" },
          { label: "Unsigned 8-bit (1 Byte)" },
          { label: "Signed 8-bit (1 Byte)" },
          { label: "Unsigned 16-bit (2 Bytes)" },
          { label: "Signed 16-bit (2 Bytes)" },
          { label: "Unsigned 32-bit (4 Bytes)" },
          { label: "Signed 32-bit (4 Bytes)" },
          { label: "Float 32-bit (4 Bytes)" },
          { label: "Float 64-bit (8 Bytes)" },
          { label: "String (1 Byte per char)" },
        ];



async function handleFetch() {
  const result = await fetchData(formData, selectedFunctionCode);
  setResult(result.data);
  console.log("RESULT:", result);
}
async function handleUpdate() {
  const result = await fetchUpdate();
  console.log("UPDATE:", result);
}
  return (
    <div
      className={`${darkMode ? "bg-gray-900 text-white" : "bg-white text-gray-900"} p-4 border border-gray-300 shadow-2xl rounded-2xl m-[2vw] h-fit md:h-[calc(100vh-4vw)] relative`}
    >
      <div className="flex flex-col gap-4">
        {/* Protocol buttons */}
        <div className="flex gap-2 justify-center">
          {protocols.map((protocol) => (
            <button
              key={protocol.id}
              onClick={() => setSelectedProtocol(protocol.id)}
              className={`px-3 py-2 border-2 rounded-2xl w-[200px] ${
                selectedProtocol === protocol.id
                  ? "bg-blue-500 text-white"
                  : darkMode
                    ? "text-white border-gray-600 hover:bg-gray-700"
                    : "text-blue-500 hover:bg-blue-100"
              }`}
            >
              {protocol.label}
            </button>
          ))}
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          <div className="col-span-1 flex flex-col gap-4">
            {/* TCP / Serial specific fields */}

            <div className="grid md:flex gap-4">
              <Input
                darkMode={darkMode}
                name="Host Name:"
                value={formData.hostname}
                onChange={(e) => handleInputChange("hostname", e.target.value)}
              />
              <Input
                darkMode={darkMode}
                name="Port:"
                value={formData.port}
                onChange={(e) => handleInputChange("port", e.target.value)}
              />
            </div>

            <div className="grid md:flex gap-4">
              <Input
                darkMode={darkMode}
                name="Slave ID:"
                value={formData.slaveID}
                onChange={(e) => handleInputChange("slaveID", e.target.value)}
              />
              <Select
                darkMode={darkMode}
                list={functionCode}
                name="Function Code:"
                value={selectedFunctionCode}
                onChange={(value) => setSelectedFunctionCode(value)}
              />
            </div>

            <div className="grid md:flex gap-4">
              <Input
                darkMode={darkMode}
                name="Data Address:"
                value={formData.dataAddress}
                onChange={(e) =>
                  handleInputChange("dataAddress", e.target.value)
                }
              />
              <Input
                darkMode={darkMode}
                name="Length:"
                value={formData.length}
                onChange={(e) => handleInputChange("length", e.target.value)}
              />
            </div>

            <div className="grid md:flex gap-4">
              <Select
                darkMode={darkMode}
                list={dataTypes}
                name="Data Type:"
                value={formData.dataType}
                onChange={(value) => handleInputChange("dataType", value)}
              />
              <Input
                darkMode={darkMode}
                name="Write value:"
                value={formData.writeValue}
                onChange={(e) =>
                  handleInputChange("writeValue", e.target.value)
                }
              />
            </div>

            <div className="grid md:flex gap-4">
              <button
                onClick={handleFetch}
                className={`${darkMode ? "bg-gray-700 text-gray-300" : "bg-blue-100 text-blue-500"} px-3 py-2 border rounded-2xl w-full`}
              >
                Read
              </button>
              <button
                disabled={!formData.writeValue}
                className={`px-3 py-2 border rounded-2xl w-full ${
                  formData.writeValue
                    ? darkMode
                      ? "bg-blue-600 text-white hover:bg-blue-700"
                      : "bg-blue-500 text-white hover:bg-blue-600"
                    : "bg-gray-500 text-gray-300 cursor-not-allowed"
                }`}
              >
                Write
              </button>
            </div>
          </div>

          <div className="col-span-1 flex flex-col gap-4">
            <div className="grid md:flex gap-4">
              <Input
                darkMode={darkMode}
                name="Search:"
                value={formData.search}
                onChange={(e) => handleInputChange("search", e.target.value)}
              />
              <Input
                darkMode={darkMode}
                name="Timeout:"
                value={formData.timeout}
                onChange={(e) => handleInputChange("timeout", e.target.value)}
              />
            </div>

            <div className="">
              <Table name="Response:" darkMode={darkMode} result={result} />
            </div>
          </div>
        </div>
      </div>

      <div className="flex justify-between absolute bottom-4 left-0 px-4 w-full ">
        <div className="flex items-center gap-2">
          <button
            onClick={() => setDarkMode(!darkMode)}
            className="p-1 rounded-full border"
          >
            {DarkMode}
          </button>
        </div>
        <div className="flex items-center gap-2">
          <p>version</p>
          <button onClick={handleUpdate} className="p-1 rounded-full border">
            {Update}
          </button>
        </div>
      </div>
    </div>
  );
}
