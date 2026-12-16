Feature: Login
    Scenario: Login fails when password is empty
    Given the user is on the Sauce Demo login page
    When the user logs in with username "standard_user" and "" as password
    Then the error "Epic sadface: Password is requireds" is displayed