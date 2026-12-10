const request=require("supertest");
const app=require("./app");
const expectCookies = require("supertest/lib/cookies");
test("Home Page",async ()=>{
    const response=await request(app).get("/");
    expect(response.statusCode).toBe(200);
    expect(response.body.message).toBe("Application Running");
});
