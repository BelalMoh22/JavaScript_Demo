const a = 10;
const arr = [1, 2, 3];
function SayMessage() {
    console.log("Hello World!");
}

export {
    SayMessage,
    a,
    arr,
};

export default function  SayHello() {
    console.log("Hello!");
}