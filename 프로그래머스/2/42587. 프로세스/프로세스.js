function solution(priorities, location) {
  let max = Math.max(...priorities);
  let answer = 0;

  while (priorities.length > 0) {
    if (priorities[0] !== max) {
      const first = priorities.shift();
      priorities.push(first);

      location =
        location === 0 ? priorities.length - 1 : location - 1;
    } else {
      if (location === 0) return answer + 1;

      priorities.shift();
      answer += 1;
      location -= 1;
      max = Math.max(...priorities);
    }
  }
}