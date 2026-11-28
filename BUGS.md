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