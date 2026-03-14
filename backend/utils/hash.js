import crypto from "crypto";

export const hashText = (text) => {
  return crypto.createHash("sha256").update(text).digest("hex");
};
