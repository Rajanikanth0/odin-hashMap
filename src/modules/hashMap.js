class HashMap {
  constructor(capacity = 8, loadFactor = 0.75) {
    this.capacity = capacity;
    this.loadFactor = loadFactor;
    this.bucket = new Array(this.capacity);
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
    
    if (!this.bucket[hashCode]) {
      this.bucket[hashCode] = [];
    }
    
    const entry = this.bucket[hashCode].find(entry => entry.key === key);
    
    if (entry) {
      entry.value = value;
      return;
    }
    
    this.bucket[hashCode].push({ key, value });
    this.size++;
    this.checkResize();
  }

  checkResize() {
    const resize = (this.size / this.capacity) > this.loadFactor;
  
    if (!resize) return;
  
    const tempBucket = this.bucket;
    this.capacity *= 2;
    this.size = 0;
    this.bucket = new Array(this.capacity);
  
    tempBucket.forEach(entry => {
      if (entry) {
        entry.forEach(({ key, value }) => {
          this.set(key, value);
        });
      }
    });
  }
}

export default HashMap;