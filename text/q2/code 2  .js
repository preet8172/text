let s = "abcabcbb";

function largestsubstring () {
let left = 0;
let maxlength = 0;
let set = new Set();

for (let right = 0; right < s.length; right++) {

    while (set.has(s[right])) {
        set.delete(s[left]);
        left++;
    }

    set.add(s[right]);

    let windowlength = right - left + 1;

    if (windowlength > maxlength) {
        maxlength = windowlength;
    }
}

return maxlength;
}

