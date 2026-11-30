import { test, expect } from "@playwright/test";

test('real user gives status 200 and verifies id name email address values', async ({ request }) =>
{
    const response = await request.get('https://jsonplaceholder.typicode.com/users/1');
    expect(response.status()).toBe(200);

    const data = await response.json();

    expect(data.id).toBe(1);
    expect(typeof data.name).toBe('string');
    expect(data.email).toContain('@');
    expect(data).toHaveProperty('address.city');
});

test('nonexistent user gives 404 status', async ({ request }) =>
{
    const response = await request.get('https://jsonplaceholder.typicode.com/users/9999');

    expect(response.status()).toBe(404);
})