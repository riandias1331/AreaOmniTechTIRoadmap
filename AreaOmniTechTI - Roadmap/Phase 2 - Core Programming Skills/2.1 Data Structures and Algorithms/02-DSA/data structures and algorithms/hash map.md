Quando usar?
Frequência


Lookup rápido


Cache


count = {}
count[x] = count.get(x, 0) + 1

🧠 Entrevistador AMA hash map.
👉 Custom hash:
 Importante só conceitualmente (collision, chaining, open addressing).


```md
# HASH MAP

## Two Sum

### Python
```py
def two_sum(nums, target):
    map = {}
    for i, n in enumerate(nums):
        if target - n in map:
            return [map[target - n], i]
        map[n] = i
Java
java
Copy code
int[] twoSum(int[] nums, int target) {
    Map<Integer, Integer> map = new HashMap<>();
    for (int i = 0; i < nums.length; i++) {
        int diff = target - nums[i];
        if (map.containsKey(diff)) {
            return new int[]{map.get(diff), i};
        }
        map.put(nums[i], i);
    }
    return null;
}