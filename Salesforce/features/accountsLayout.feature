@account 
Feature: Account Layout

    Background: 
        Given the user is on the accounts object creation page
    
    Scenario Outline: "Hot", "Warm", "Cold" exists on the raitings picklist
        When users selects "<raiting>"
        Then testing heading is visible
        And Details tab values exists

        Examples:
            | raiting |
            | Hot     |
            | Warm    |
            | Cold    |
