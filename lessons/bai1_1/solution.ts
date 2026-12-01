import crypto from "crypto";

export type Block = {
  index: number;
  timestamp: string;
  transactions: any[];
  previous_hash: string;
  current_hash: string;
};

export function isValidBlock(block: Block): boolean {
  const rawData =
    block.index +
    block.timestamp +
    JSON.stringify(block.transactions) +
    block.previous_hash;

  const expectedHash = crypto
    .createHash("sha256")
    .update(rawData)
    .digest("hex");

  return block.current_hash === expectedHash;
}