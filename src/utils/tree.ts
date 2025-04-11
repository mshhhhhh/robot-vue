export const textAddLineBreak = (text: string, rowStrLength: number) => {
  let num = 0;
  let result = "";
  if (!text || rowStrLength <= 0) return text;
  for (const char of text) {
    if (num >= rowStrLength) {
      result += `${char}\n`;
      num = 0;
    } else {
      result += char;
      num++;
    }
  }
  if (result.endsWith("\n")) {
    result = result.substring(0, result.length - 1);
  }
  return result;
};
