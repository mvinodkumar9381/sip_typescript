import { describe, test, expect } from "vitest";

import request from "supertest"; 
import app from "../src/server";

describe("Get Investor API", () => {

    test("Valid API call", async () => {

        const result = await request(app)
            .get('/api/investors/INV001');

        console.log(`Body of the response ${JSON.stringify(result.body)}`);

        expect(result.status).toBe(200);

    });

    test("Invalid API call", async () => {

        const result = await request(app)
            .get('/api/investors/INVALID_ID');

        console.log(`Body of the response ${JSON.stringify(result.body)}`);

        expect(result.status).toBe(404);

    });

});