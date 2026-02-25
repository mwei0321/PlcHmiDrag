
export const varType = {
    "int8": { name: "int8", length: 1 },
    "uint8": { name: "uint8", length: 1 },
    "int16": { name: "int16", length: 2 },
    "uint16": { name: "uint16", length: 2 },
    "int32": { name: "int32", length: 4 },
    "uint32": { name: "uint32", length: 4 },
    "float": { name: "float", length: 4 },
    "double": { name: "double", length: 8 },
    "bool": { name: "bool", length: 1 },
    "string": { name: "string", length: 255 }
}

interface VarItemIF {
    id: string
    name: string
    type: string
    value: string
    description: string
}

export type { VarItemIF }

