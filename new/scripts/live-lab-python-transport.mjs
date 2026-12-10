import { fileURLToPath } from "node:url";
import { createNativeTransport } from "./live-lab-native-transport.mjs";

const helper = fileURLToPath(new URL("./live-lab-python.py", import.meta.url));

export function createPythonTransport(options) {
  return createNativeTransport({...options,command:"python3",args:["-I","-B",helper],errorCode:"PYTHON_TRANSPORT_ERROR"});
}
