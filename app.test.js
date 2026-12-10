// const request = require("supertest");
// const { app, newapi} = require("./app");

// test("Check hello API", async () => {
//     const response = await request(app).get("/hello");
//     expect(response.statusCode).toBe(200);
//     expect(response.body.message).toBe("Hello Students");
// });

// test("Check for another api", async () => {
//     const response = await request(app).get("/hii");
//     expect(response.statusCode).toBe(200);
//     expect(response.body.message).toBe("This is an API testing");
// })
const add = require('./app')
test('addition',()=>{
    expect(add(10, 20)).toBe(30)
})