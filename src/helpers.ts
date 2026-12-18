const nums: string[] = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "0"];
const punc: string[] = [
  " ", "\t", "\n", "\r",
  ",", ".", "!", "?", ";", ":",
  "(", ")", "[", "]", "{", "}",
  "\"", "'",
];

function charInArray(c: string, a: string[]): boolean {
  return a.indexOf(c) !== -1;
}

export function firstNumber(s: string): number | null {
  // It is not true that you can't write bad code
  // You just need to believe in yourself
  // and tell yourself reviewer won't see it
  // I'm sorry you had to see this code
  let last_c = " ";
  let n = "";
  let counting = false;
  for (const c of s) {
    if (counting) {
      if (charInArray(c, nums)) {
        n += c;
      } else if (charInArray(c, punc)) {
        return Number(n);
      } else {
        n = "";
        counting = false;
      };
    };
    if (charInArray(last_c, punc) && charInArray(c, nums) && !counting) {
      counting = true;
      n += c;
    };
    last_c = c
  };

  return counting ? Number(n) : null;
}
