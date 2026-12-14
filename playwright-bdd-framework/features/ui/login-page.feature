Feature: Login feature in Creatio CRM application
    As a user, We want to use this feature file to validate different scenarios related to the login page and login functionality in the Creatio CRM application.

    Scenario: Verify the login page is launched successfully
        Given Launch the Creatio CRM application
        Then The cookies page should be displayed
        And The cookies page selection buttons should be visible
        When User clicks on the "allow all" button
        Then The cookies pop-up should be closed
        And The login page should be displayed

    @regression
    Scenario Outline: Verify the login functionality with "<scenario>" credentials
        Given Launch the Creatio CRM application
        Then The cookies page should be displayed
        And The cookies page selection buttons should be visible
        When User clicks on the "allow all" button
        Then The cookies pop-up should be closed
        And The login page should be displayed
        When User enters "<username>" and "<password>"
        And Click on the login button
        Then Login should be "<result>"

        Examples:
            | scenario | username                       | password                | result  |
            | invalid  | invalid-mail@test.com          | Invalid#123456          | failure |
            | valid    | bharattechacademy5@outlook.com | BharathTechAcademy#1234 | success |

    Scenario: Verify the forgot password functionality on the login page
        Given Launch the Creatio CRM application
        Then The cookies page should be displayed
        And The cookies page selection buttons should be visible
        When User clicks on the "allow all" button
        Then The cookies pop-up should be closed
        And The login page should be displayed
        When User enters "bharattechacademy5@outlook.com"
        And Click on the forgot Password link
        Then The forgot password confirmation message should be displayed

    Scenario: Verify social media login options available on the login page
        Given Launch the Creatio CRM application
        Then The cookies page should be displayed
        And The cookies page selection buttons should be visible
        When User clicks on the "allow all" button
        Then The cookies pop-up should be closed
        And The login page should be displayed
        And The social media login options should be displayed