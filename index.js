import getPosts, { getPostsLength } from "./postController.js";
import { generateRandomNumber } from "./utils.js";

console.log(getPosts());

console.log(`Posts Length: ${getPostsLength()}`);

// console.log(`Random Number: ${generateRandomNumber()}`);

// console.log(`Celcius to fahrenhiet: ${celciusToFahrenhiet(0)}`);