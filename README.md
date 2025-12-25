## NodeJS Core Foundation - File System Module - Deleting Files

we 
 - Created Files
 - Deleted Files (Sync and Async) 
 - Read Files
 - appended to Files


Sync delete: Program waits for file to be deleted.
Async delete: Program does not wait, keeps going while file deletes

# Sync delete (waits):

```
const fs = require('fs');
fs.unlinkSync('file.txt');
console.log('File deleted!');
```

# Async delete (does not wait):

```
const fs = require('fs');
fs.unlink('file.txt', () => {
  console.log('File deleted!');
});
console.log('This prints before file is deleted.');
```

we 
 - exploring 'path' 
 