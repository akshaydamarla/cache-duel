# Cache Duel

Can a larger cache miss more often? Open **index.html** directly in a browser and choose **Try Belady’s anomaly**. The example uses the same twelve page references for both policies.

| Slots | FIFO misses | LRU misses |
| ---: | ---: | ---: |
| 3 | 9 | 10 |
| 4 | 10 | 8 |

Each row shows the cache after the access. Read it from the next eviction candidate on the left to the newest entry on the right. A FIFO hit leaves the order alone. An LRU hit moves that key to the back.

Enter up to 60 space-separated keys, change the slot count, then press Replay. The extra-slot comparison uses the same input. The page runs offline.

## Tests

Run `node --test cache.test.js` with Node.js 18+. The replay function snapshots each step so earlier rows stay intact. Keeping those copies takes O(accesses × slots) space.
