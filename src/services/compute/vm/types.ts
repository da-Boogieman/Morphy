export enum OpCode {
  CONSTANT = 0x01,
  ADD = 0x02,
  SUBTRACT = 0x03,
  MULTIPLY = 0x04,
  DIVIDE = 0x05,
  LOAD = 0x10,
  STORE = 0x11,
  CALL = 0x20,
  RETURN = 0x21,
  JUMP = 0x30,
  JUMP_IF = 0x31
}

export type VMInstruction =
  | { type: 'constant'; value: number }
  | { type: 'arithmetic'; opcode: OpCode }
  | { type: 'load'; address: number }
  | { type: 'store'; address: number }
  | { type: 'call'; address: number; args: number }
  | { type: 'return' }
  | { type: 'jump'; offset: number }
  | { type: 'jumpIf'; offset: number };

export interface VMContext {
  [key: string]: unknown;
}

export interface VMState {
  pc: number;
  sp: number;
  running: boolean;
  error: string | null;
}
