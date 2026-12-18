Feature: Login
    @negative @foo
    Scenario: Login fails when password is empty
    Given the user is on the Sauce Demo login page
    When the user logs in with username "standard_user" and "" as password
    Then the error "Epic sadface: Password is required" is displayed

    @positive @foo
    Scenario: Login is correct when password is not empty 
    Given the user is on the Sauce Demo login page
    When the user logs in with username "standard_user" and "secret_sauce" as password
    Then the user is correctly loged into the app