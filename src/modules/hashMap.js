class HashMap {
  constructor(capacity = 8, loadFactor = 0.75) {
    this.capacity = capacity;
    this.loadFactor = loadFactor;
    this.buckets = new Array(this.capacity);
    this.size = 0;
  }

  hash(key) {    
    const primeNumber = 31;
    let hashCode = 0;
  
    for (let i=0; i < key.length; i++) {
      hashCode = primeNumber * hashCode + key.charCodeAt(i);
    }

    return hashCode % this.capacity;
  }
  
  set(key, value) {
    const hashCode = this.hash(key);
    
    if (!this.buckets[hashCode]) {
      this.buckets[hashCode] = [];
    }
    
    const entry = this.buckets[hashCode].find(entry => entry.key === key);
    
    if (entry) {
      entry.value = value;
      return;
    }
    
    this.buckets[hashCode].push({ key, value });
    this.size++;
    this.checkResize();
  }

  checkResize() {
    const resize = (this.size / this.capacity) > this.loadFactor;
  
    if (!resize) return;
  
    const tempBucket = this.buckets;
    this.capacity *= 2;
    this.size = 0;
    this.buckets = new Array(this.capacity);
  
    tempBucket.forEach(entry => {
      if (entry) {
        entry.forEach(({ key, value }) => {
          this.set(key, value);
        });
      }
    });
  }

  get(key) {
    const entry = this.#findEntry(key);
    return (entry) ? entry.value : null;
  }

  has(key) {
    const entry = this.#findEntry(key);
    return Boolean(entry);
  }

  #findEntry(key) {
    const hashCode = this.hash(key);
    const bucket = this.buckets[hashCode];
    return (bucket) ? bucket.find(entry => entry.key === key) : null;
  }

  remove(key) {
    const hashCode = this.hash(key);
    const bucket = this.buckets[hashCode];

    if (!bucket) return false;

    const index = bucket.findIndex(entry => entry.key === key);
    if (index === -1) return false;

    bucket.splice(index, 1);
    this.size--;
    return true;
  }

  length() {
    return this.size;
  }

  clear() {
    this.buckets = new Array(this.capacity);
    this.size = 0;
  }

  keys() {
    return this.buckets.flat().map(entry => entry.key);
  }

  values() {
    return this.buckets.flat().map(entry => entry.value);
  }

  entries() {
    return this.buckets.flat().map(entry => [entry.key, entry.value]);
  }
}

export default HashMap;