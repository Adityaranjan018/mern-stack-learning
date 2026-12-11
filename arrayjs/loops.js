let a = [11, 22, 33, 44, 55];
//for (let index = 0; index < a.length; index++) {
//   const element = a[index];
//   console.log(element);
//}
//a.forEach((value, index, arr) => {
//    console.log(value, index, arr);
//})
//let object = {
//    a: 11,
//    b: 22,
//    c: 33
//};
//for (const key in object) {
//    if (Object.hasOwnProperty.call(object, key)) {
//            const element = object[key];
//            console.log(element);
//    }
//}
for (const iterator of a) {
    console.log(iterator);
}
