import {EventEmitter} from 'events';

const myEmitter = new EventEmitter();

function greetHandler( name ){
    console.log('Hello, welcome to the event demo! ' + name);
}

function farewellHandler( name){
    console.log('Goodbye, thanks for visiting the event demo! ' + name);
}

// Register event listenrs
myEmitter.on('greet', greetHandler);
myEmitter.on('farewell', farewellHandler);

// Emit events
myEmitter.emit('greet', 'Anders');
myEmitter.emit('farewell', 'Anders');

// Error handling
myEmitter.on('error', (err) => {
    console.error('An error occurred:', err);
});

//Simulate error
myEmitter.emit('error', new Error('Something went wrong!'));