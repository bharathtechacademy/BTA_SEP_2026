Feature: Cookies feature in Creatio CRM application
    As a user, We want to use this feature file to validate different scenarios related to the cookies page and cookies configurations in the Creasio CRM application.

    Scenario: Verify the cookies page is displayed correctly
        Given Launch the Creatio CRM application
        Then The cookies page should be displayed

    Scenario: Verify the consent message displayed in the cookies pop-up
        Given Launch the Creatio CRM application
        Then The cookies page should be displayed
        And The consent message should be visible in the cookies pop-up
            """
            We may use cookies and similar technologies to collect information about the ways you interact with and use the website
            """
    Scenario: Verify the cookies page logos
        Given Launch the Creatio CRM application
        Then The cookies page should be displayed
        And The cookies page logos should be visible

    Scenario: Verify the cookies page switch buttons
        Given Launch the Creatio CRM application
        Then The cookies page should be displayed
        And The cookies page switch buttons should be visible

    Scenario: Verify the cookies page selection buttons
        Given Launch the Creatio CRM application
        Then The cookies page should be displayed
        And The cookies page selection buttons should be visible

    Scenario: Verify the cookies page show details link functionality
        Given Launch the Creatio CRM application
        Then The cookies page should be displayed
        And The cookies page show details link should be visible
        When User clicks on the show Details link
        Then Cookies pop-up should be displayed in the expanded view

    @regression
    Scenario: Verify the cookies pop-up is closed affter clicking on selection button
        Given Launch the Creatio CRM application
        Then The cookies page should be displayed
        And The cookies page selection buttons should be visible
        When User clicks on the "allow all" button
        Then The cookies pop-up should be closed

