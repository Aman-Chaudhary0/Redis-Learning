const client = require('./client');

async function init() {
    // await client.lpush('messages', 1);
    // await client.lpush('messages', 2);
    // await client.lpush('messages', 3);
    // await client.lpush('messages', 4);
    // Pair RPOP with LPUSH to process messages in FIFO order.
    const result = await client.rpop('messages');
    // RPOP returns null when the list is empty.
    // Inspect the popped value before processing the next message.
    console.log(result);
    
}


init()