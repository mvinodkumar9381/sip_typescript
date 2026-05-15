import { test, expect } from "vitest";
import { sum } from "../src/controllers/testing";
import { describe } from "node:test";

// describe('Testing Authentication related', () => {    
//     test('User Object matching',()=>{
//         const user = {
//             name: 'Vinod',
//             email: 'vinod@gmail.com'
//         };
//         expect(user.name).toEqual({name: 'Vinod'});
//         expect(user.email).toEqual({email: 'vinod@gmail.com'});
//     })
// });


test('If 2 + 2 is added result should be 4', () => {
    expect(sum(2, 2)).toBe(4);
});


