# BUG 1
    Symptom: test that is expected to pass failed. said that the element was resolved multiple times but that two elements were found by the locator and to be visible expects one element
    Root cause: getByRole("heading"). to be visible is strict and requires only one element to be called on
    Fix: getByRole("heading").getByText("Login Page")
    How I verified: re ran the tests and saw that they passed
# BUG 2
    Symptom: no symptom test passed. but if there were to be a delay between the button being clicked and the page being updated it could have failed. an unawaited click might cause a race condition, but the following URL assertion can sometimes compensate by retrying until navigation finishes. That's why the original test passed.
    Root cause: await missing before calling logoutbutton.click()
    Fix: add await
    How I verified: i re ran the test and it passed but it passed at the beginning so not much changed.

# Bug 3

Prediction: What did you originally think would happen without await?

    I thought that the test would fail because the non awaited expect would instantly fail. I thought maybe it could also pass from some gap in my understanding.


What actually happened: Include the relevant terminal output from Experiments A, B, and C.

without await the test failed. the test completed without waiting for the assertion to resolve into either a pass or fail
A
- Expect "toHaveValue" locator('#dropdown') with timeout 5000ms
- waiting for locator('#dropdown')
    14 × locator resolved to <select id="dropdown">…</select>
- unexpected value ""

the actual test waited for the assertion to resolve and it found unexpected value

B
- Expect "toHaveValue" locator('#dropdown') with timeout 5000ms
- waiting for locator('#dropdown')
- Test ended.

The test ended before the toHaveValue could resolve
C
- Expect "toHaveValue" locator('#dropdown') with timeout 5000ms
- waiting for locator('#dropdown')
- locator resolved to <select id="dropdown">…</select>
- unexpected value ""
- Test ended.

The test waited for the dropdown to be accessed but not for the toHaveValue to resolve so it still has test ended


Why: Explain why the assertion started running but didn't finish, and why the test function could end first.

it kept checking the value and the rest of the code didn't wait for it to reslove so it reached the last line of the test and finished before the assertion could resolve

Rule I'll follow: What coding practice will you use to avoid this problem?
Always await asynchronous assertions and Playwright actions so the test waits for their results before completing.