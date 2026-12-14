Feature: Load testing in GitHub application
    As a user, I want to validate the load handling capabilities of the GitHub API.

    Scenario: Perform a load test on the Git API.
        Given Initialize the JMeter utility
        Then Run the JMeter test plan "LoadTest.jmx" and publish the results