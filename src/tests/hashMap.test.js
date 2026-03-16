import HashMap from "../modules/hashMap.js";

let hm;
beforeEach(() => {
  hm = new HashMap();
})

describe("set method", () => {
  test("same keys", () => {
    hm.set("age", 25);
    hm.set("age", 24);
  
    expect(hm.size).toBe(1);
  })

  test("more than buckets length", () => {
    // initial buckets length is 8
    hm.set('apple', 'red')
    hm.set('banana', 'yellow')
    hm.set('carrot', 'orange')
    hm.set('dog', 'brown')
    hm.set('elephant', 'gray')
    hm.set('frog', 'green')

    expect(hm.capacity).toBe(8);

    hm.set('grape', 'purple')

    expect(hm.capacity).toBe(16);

    hm.set('hat', 'black')
    hm.set('ice cream', 'white')
    hm.set('jacket', 'blue')
    hm.set('kite', 'pink')
    hm.set('lion', 'golden')

    expect(hm.capacity).toBe(16);
  })
})

describe("get method", () => {
  test("key is not found", () => {
    hm.set("color", "orange");
    expect(hm.get("name")).toBeNull();
  })

  test("returns value by the key", () => {
    hm.set("name", "orange");
    hm.set("color", "orange color");

    expect(hm.get("name")).toBe("orange");
  })
})

describe("has method", () => {
  test("key is not found", () => {
    hm.set("color", "orange");
    expect(hm.has("name")).toBe(false);
  })
  test("return true for keys in the hashMap", () => {
    hm.set("name", "orange");
    hm.set("color", "orange color");

    expect(hm.has("name")).toBe(true);
  })
})

describe("remove method", () => {
  test("key not found", () => {
    hm.set("color", "orange");
    expect(hm.remove("name")).toBe(false);
  })
  test("removes the given key entry", () => {
    hm.set("name", "orange");
    hm.set("color", "orange color");

    expect(hm.has("color")).toBe(true);
    expect(hm.remove("color")).toBe(true);
    expect(hm.has("color")).toBe(false);
  })
  test("removes only the given collision key entry", () => {
    hm.set("name", "orange");
    hm.set("color", "orange color");

    expect(hm.has("color")).toBe(true);
    expect(hm.remove("color")).toBe(true);
    expect(hm.has("color")).toBe(false);
  })
})

describe("clear method", () => {
  test("empty hashMap", () => {
    expect(hm.length()).toBe(0);
    hm.clear();
    expect(hm.length()).toBe(0);
  })

  test("clear all entries", () => {
    hm.set("name", "orange");
    hm.set("color", "orange color");

    expect(hm.length()).toBe(2);
    hm.clear();
    expect(hm.length()).toBe(0);
  })
})

describe("keys method", () => {
  test("empty hashMap", () => {
    expect(hm.keys()).toEqual([]);
  })
  test("returns an array of keys", () => {
    hm.set('name', 'apple');
    hm.set('color', 'blue');

    expect(hm.keys()).toEqual(['name', 'color']);
  })
})

describe("keys method", () => {
  test("empty hashMap", () => {
    expect(hm.values()).toEqual([]);
  })
  test("returns an array of values", () => {
    hm.set('name', 'apple');
    hm.set('color', 'blue');

    expect(hm.values()).toEqual(['apple', 'blue']);
  })
})

describe("entries method", () => {
  test("empty hashMap", () => {
    expect(hm.entries()).toEqual([]);
  })
  test("returns an array of key-value pairs", () => {
    hm.set("name", "apple");
    hm.set("color", "blue");

    expect(hm.entries()).toEqual([
      ["name", "apple"],
      ["color", "blue"]
    ]);
  })
})