Feature: API testing in GitHub application
    As a user, I want to validate all the Git repository-related API validations in this feature file.

    Background:Initialize API request context
        Given User has initialized the API request context

    Scenario: Request to create a duplicate repository within GitHub
        When User send a "POST" request with endpoint "/user/repos" to create repository with the name "playwright-repo"
        Then User should receive a response with status code 422
        And User should receive a status message "Unprocessable Entity"
        And User should receive a body having "errors[0].message" as "name already exists on this account"
        And User should receive a body having "errors[0].message" datatype as "string"

    Scenario: Request to create a valid repository within GitHub
        When User send a "POST" request with endpoint "/user/repos" to create repository with the name "validRepo"
        Then User should receive a response with status code 201
        And User should receive a status message "Created"
        And User should receive a body having "name" as "validRepo"
        And User should receive a body having "name" datatype as "string"

    Scenario: Request to update a valid repository within GitHub
        When User send a "PATCH" request with endpoint "/repos/bharathtechacademy42/validRepo" to update repository description "updated-repo"
        Then User should receive a response with status code 200
        And User should receive a status message "OK"
        And User should receive a body having "description" as "updated-repo"
        And User should receive a body having "description" datatype as "string"

    Scenario: Request to get a valid repository within GitHub
        When User send a "GET" request with endpoint "/repos/bharathtechacademy42/validRepo"
        Then User should receive a response with status code 200
        And User should receive a status message "OK"
        And User should receive a body having "description" as "updated-repo"
        And User should receive a body having "description" datatype as "string"

    Scenario: Request to delete a valid repository within GitHub
        When User send a "DELETE" request with endpoint "/repos/bharathtechacademy42/validRepo"
        Then User should receive a response with status code 204
        And User should receive a status message "No Content"