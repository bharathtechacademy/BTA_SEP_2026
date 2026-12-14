import { Given,When,Then } from '@cucumber/cucumber';
import {JMeterCommons} from '../../commons/load/jmeter-commons';

let jmeter:any;

//Given Initialize the JMeter utility
Given('Initialize the JMeter utility', async function () {
    jmeter = new JMeterCommons();
});

//Then Run the JMeter test plan "LoadTest.jmx" and publish the results.
Then('Run the JMeter test plan {string} and publish the results', async function (testPlan: string) {
    await jmeter.runJMeterTestPlan(testPlan);
});