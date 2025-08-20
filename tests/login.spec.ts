import { test } from "@playwright/test";
import { LoginPage } from "../pages/LoginPage"
import dataSet from "../data/dataSet.json"

  let loginPage: LoginPage

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page)
    await loginPage.goto()
  })  

test.describe("Login test cases", () => {
  dataSet.success.forEach((scenario) => {
    test(scenario.testScenario, async () => {
      await loginPage.login(scenario.userName, scenario.password)
      await loginPage.loginSuccess()
    })
  })

  dataSet.failure.forEach((scenario) => {
      test(scenario.testScenario, async () => {
        await loginPage.login(scenario.userName, scenario.password);
        await loginPage.loginFailurecredentials(scenario.expectedError)
               });
  })
  dataSet.failure_required.forEach((scenario) => {
      test(scenario.testScenario, async () => {
        await loginPage.login(scenario.userName, scenario.password);
        await loginPage.loginFailureusername(scenario.missingField, scenario.expectedError)
      });
  })
  
})


