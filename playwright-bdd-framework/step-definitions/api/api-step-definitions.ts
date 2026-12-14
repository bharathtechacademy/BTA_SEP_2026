import { Given,When,Then } from '@cucumber/cucumber';
import {APICommons} from '../../commons/api/api-commons';
import data from '../../testdata/api/data.json';

let api:APICommons;

//Given User has initialized the API request context
Given('User has initialized the API request context', async function () {
    api = new APICommons();
    await api.intializeRequestContext();
});

//User send a "POST" request with endpoint "/user/repos" to create repository with the name "playwright-repo"
When('User send a {string} request with endpoint {string} to create repository with the name {string}', async function (requestType:string, endpoint:string, repoName:string) {
    let reqBody = data.duplicateRepo.payload;
    reqBody.name = repoName;
    await api.getResponse(requestType, endpoint, reqBody);
});

//Then User should receive a response with status code 422
Then('User should receive a response with status code {int}', async function (statusCode:number) {
    await api.validateStatusCode(statusCode);
});

//And User should receive a status message "Unprocessable Entity"
Then('User should receive a status message {string}', async function (statusMessage:string) {
    await api.validateStatusMessage(statusMessage);
});

//And User should receive a body having "errors[0].message" as "name already exists on this account"
Then('User should receive a body having {string} as {string}', async function (key:string, value:string) {
    await api.validateResponseBody(key, value);
});

//And User should receive a body having "errors[0].message" datatype as "string"
Then('User should receive a body having {string} datatype as {string}', async function (key:string, datatype:string) {
    await api.validateResponseSchema(key, datatype);
});

//When User send a "PATCH" request with endpoint "/repos/bharathtechacademy05/playwright-repo-valid" to update repository description "updated-repo"
When('User send a {string} request with endpoint {string} to update repository description {string}', async function (requestType:string, endpoint:string, description:string) {
    let reqBody = data.updateRepo.payload;
    reqBody.description = description;
    await api.getResponse(requestType, endpoint, reqBody);
});

//When User send a "GET" request with endpoint "/repos/bharathtechacademy05/playwright-repo-valid"
When('User send a {string} request with endpoint {string}', async function (requestType:string, endpoint:string) {
    await api.getResponse(requestType, endpoint);
});